@echo off
cd /d "%~dp0"
if not exist "index.html" (
 echo Khong tim thay index.html. Hay giai nen toan bo file ZIP.
 pause
 exit /b 1
)
start "" "%~dp0index.html"
