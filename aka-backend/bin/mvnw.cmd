@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    http://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
@REM KIND, either express or implied.  See the License for the
@REM specific language governing permissions and limitations
@REM under the License.
@REM ----------------------------------------------------------------------------

@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script for Windows
@REM ----------------------------------------------------------------------------

@echo off
@setlocal

set ERROR_CODE=0

@REM To isolate internal variables from possible setup-scripts, we use a prefix
set MAVEN_CMD_LINE_ARGS=%*

@REM %1 is the folder where the script resides
set DIRNAME=%~dp0
if "%DIRNAME%" == "" set DIRNAME=.

set APP_BASE_NAME=%~n0
set APP_HOME=%DIRNAME%

@REM Resolve any "." and ".." in APP_HOME to make it shorter and cleaner
for %%i in ("%APP_HOME%") do set APP_HOME=%%~fI

@REM Find the project base directory, i.e. the directory that contains the folder ".mvn".
@REM Fallback to current working directory if not found.

set MAVEN_PROJECTBASEDIR=%MAVEN_BASEDIR%
if not "%MAVEN_PROJECTBASEDIR%" == "" goto endReadBaseDir

set MAVEN_PROJECTBASEDIR=%APP_HOME%
:findBaseDir
if exist "%MAVEN_PROJECTBASEDIR%\.mvn" goto endReadBaseDir
set MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR%\..
if exist "%MAVEN_PROJECTBASEDIR%" goto findBaseDir
set MAVEN_PROJECTBASEDIR=%APP_HOME%

:endReadBaseDir

set MAVEN_WRAPP_PROPERTIES="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.properties"
if not exist %MAVEN_WRAPP_PROPERTIES% (
  echo Error: Could not find %MAVEN_WRAPP_PROPERTIES% >&2
  set ERROR_CODE=1
  goto end
)

@REM Extract distributionUrl
for /f "tokens=2 delims==" %%i in ('findstr /i "distributionUrl" %MAVEN_WRAPP_PROPERTIES%') do set MAVEN_DIST_URL=%%i
@REM Strip any whitespace
for /f "tokens=* delims= " %%i in ("%MAVEN_DIST_URL%") do set MAVEN_DIST_URL=%%i

@REM Strip any Windows carriage returns
set MAVEN_DIST_URL=%MAVEN_DIST_URL:^
=%

if "%MAVEN_DIST_URL%" == "" (
  echo Error: distributionUrl not specified in maven-wrapper.properties >&2
  set ERROR_CODE=1
  goto end
)

set WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"
if exist %WRAPPER_JAR% goto run

@REM Try downloading the jar
echo Downloading Maven Wrapper...
set DOWNLOAD_URL="https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar"
powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('%DOWNLOAD_URL%', '%WRAPPER_JAR%')"
if %ERRORLEVEL% neq 0 (
  echo Error: Failed to download Maven Wrapper JAR >&2
  set ERROR_CODE=1
  goto end
)

:run
@REM Find java.exe
if not "%JAVA_HOME%" == "" goto valUseJavaHome

set JAVA_EXE=java.exe
%JAVA_EXE% -version >NUL 2>&1
if "%ERRORLEVEL%" == "0" goto init

echo.
echo Error: JAVA_HOME is not defined correctly.
echo   We cannot execute %JAVA_EXE%
echo.
set ERROR_CODE=1
goto end

:valUseJavaHome
set JAVA_HOME=%JAVA_HOME:"=%
set JAVA_EXE="%JAVA_HOME%\bin\java.exe"

if exist %JAVA_EXE% goto init

echo.
echo Error: JAVA_HOME is set to an invalid directory.
echo   JAVA_HOME = %JAVA_HOME%
echo   Please set the JAVA_HOME variable in your environment to match the
echo   location of your Java installation.
echo.
set ERROR_CODE=1
goto end

:init
%JAVA_EXE% -classpath %WRAPPER_JAR% org.apache.maven.wrapper.MavenWrapperMain %MAVEN_CMD_LINE_ARGS%
if %ERRORLEVEL% neq 0 (
  set ERROR_CODE=%ERRORLEVEL%
)

:end
@endlocal & set ERROR_CODE=%ERROR_CODE%
exit /B %ERROR_CODE%
