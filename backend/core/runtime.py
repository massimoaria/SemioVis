"""Process plumbing for the desktop sidecar: loopback socket and parent watchdog."""

from __future__ import annotations

import ctypes
import logging
import os
import socket
import sys
import threading
import time

logger = logging.getLogger(__name__)

PORT_LINE_PREFIX = "SEMIOVIS_PORT="


def bind_socket(host: str, port: int) -> socket.socket:
    """Bind the listening socket up front so port 0 yields a known free port."""
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    if sys.platform != "win32":
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    sock.bind((host, port))
    sock.listen(128)
    return sock


def announce_port(port: int) -> None:
    """Tell the desktop shell which port we bound (it reads our stdout)."""
    print(f"{PORT_LINE_PREFIX}{port}", flush=True)


def watch_parent(pid: int, on_exit) -> None:
    """Call on_exit() when process `pid` (the desktop shell) is gone.

    Covers crashes and force-quits, where the shell gets no chance to kill us.
    """
    if pid <= 0:
        return

    def _watch_windows():
        kernel32 = ctypes.windll.kernel32  # type: ignore[attr-defined]
        handle = kernel32.OpenProcess(0x00100000, False, pid)  # SYNCHRONIZE
        if not handle:
            logger.warning("Parent process %d not found", pid)
            on_exit()
            return
        kernel32.WaitForSingleObject(handle, 0xFFFFFFFF)  # INFINITE
        on_exit()

    def _watch_posix():
        while True:
            if os.getppid() != pid:  # re-parented: the shell is gone
                on_exit()
                return
            time.sleep(1)

    target = _watch_windows if sys.platform == "win32" else _watch_posix
    threading.Thread(target=target, daemon=True, name="parent-watchdog").start()
