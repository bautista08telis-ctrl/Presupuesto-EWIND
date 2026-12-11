@echo off
title JMEV EWIND - Ficha Tecnica Interactiva
cd /d "%~dp0"
echo Iniciando servidor local de la Ficha Tecnica JMEV EWIND...
start "" http://localhost:4174
npm run preview -- --port 4174
pause
