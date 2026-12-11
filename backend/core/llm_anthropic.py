"""Claude interpretation provider (optional; requires the user's own API key).

Kept separate from the provider-neutral dispatcher in core.interpretation.
"""

from __future__ import annotations

import logging

import anthropic

logger = logging.getLogger(__name__)

DEFAULT_MODEL = "claude-opus-5-5"


async def call_claude(prompt: str, img_base64: str | None, api_key: str,
                      model: str = DEFAULT_MODEL) -> str | None:
    """Return Claude's interpretation, or None if it cannot produce one.

    Server-side refusal fallbacks are enabled ("default" routing), so a
    request declined by a safety classifier is retried on a suitable model
    within the same call.
    """
    content: list[dict] = []
    if img_base64:
        content.append({
            "type": "image",
            "source": {"type": "base64", "media_type": "image/jpeg", "data": img_base64},
        })
    content.append({"type": "text", "text": prompt})

    async with anthropic.AsyncAnthropic(api_key=api_key, timeout=60.0) as client:
        try:
            response = await client.beta.messages.create(
                model=model,
                max_tokens=16000,
                output_config={"effort": "medium"},
                betas=["server-side-fallback-2026-07-01"],
                fallbacks="default",
                messages=[{"role": "user", "content": content}],
            )
        except anthropic.AuthenticationError:
            logger.warning("Claude: invalid API key")
            return None
        except anthropic.RateLimitError:
            logger.warning("Claude: rate limited after retries")
            return None
        except anthropic.APIStatusError as e:
            logger.warning("Claude: API error %s: %s", e.status_code, e.message)
            return None
        except anthropic.APIConnectionError as e:
            logger.warning("Claude: connection error: %s", e)
            return None

    if response.stop_reason == "refusal":
        logger.warning("Claude: request declined")
        return None
    text = "".join(b.text for b in response.content if b.type == "text").strip()
    return text or None
