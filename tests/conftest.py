"""Shared pytest setup."""

import os

# torch (via ultralytics) and OpenCV each ship their own OpenMP runtime; loading
# both aborts the process. Temporary until the torch dependency is removed (F1).
os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")
