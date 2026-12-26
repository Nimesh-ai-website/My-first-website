@echo off
setlocal
cd /d "%~dp0"
set "SHOP_OPEN_BROWSER=1"

where py >nul 2>nul
if not errorlevel 1 goto use_py

where python >nul 2>nul
if not errorlevel 1 goto use_python

echo Python 3 was not found. Install Python 3, then run this file again.
pause
exit /b 1

:use_py
py -3 server.py
goto finished

:use_python
python server.py

:finished
if errorlevel 1 (
  echo The Flipkart demo stopped because the server could not start.
  echo Check whether port 8000 is already in use.
  pause
)
