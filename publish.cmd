@echo off
rem One-line publish: type  publish  (or  .\publish "message"  in PowerShell) in this folder.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\publish.ps1" %*
