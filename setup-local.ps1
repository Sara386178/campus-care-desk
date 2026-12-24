$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$xamppRoot = if ($env:XAMPP_ROOT) { $env:XAMPP_ROOT } else { 'C:\xampp' }
$mysqlCli = Join-Path $xamppRoot 'mysql\bin\mysql.exe'
if (-not (Test-Path -LiteralPath $mysqlCli)) {
  throw "XAMPP MariaDB client not found at $mysqlCli. Install XAMPP and set XAMPP_ROOT if installed elsewhere."
}
if (-not (Test-Path -LiteralPath (Join-Path $xamppRoot 'mysql\data'))) {
  throw "XAMPP database folder is missing under $xamppRoot."
}
$envFile = Join-Path $projectRoot '.env'
if (Test-Path -LiteralPath $envFile) {
  throw '.env already exists. Keep your existing local credentials; remove it only if you want setup-local.ps1 to generate new ones.'
}
$dbPassword = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(24)).ToLowerInvariant()
$adminPassword = [Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(24)).TrimEnd('=').Replace('+','A').Replace('/','B')
$sessionSecret = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32)).ToLowerInvariant()
$sql = "CREATE DATABASE IF NOT EXISTS campus_care CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; CREATE USER IF NOT EXISTS 'care_app'@'127.0.0.1' IDENTIFIED BY '$dbPassword'; ALTER USER 'care_app'@'127.0.0.1' IDENTIFIED BY '$dbPassword'; GRANT SELECT, INSERT, UPDATE, CREATE, ALTER ON campus_care.* TO 'care_app'@'127.0.0.1'; FLUSH PRIVILEGES;"
& $mysqlCli --protocol=TCP --host=127.0.0.1 --port=3306 --user=root --execute=$sql
if ($LASTEXITCODE -ne 0) { throw 'Could not create the local campus_care database account. Confirm MySQL is running in XAMPP and try again.' }
@"
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=campus_care
DB_USER=care_app
DB_PASSWORD=$dbPassword
ADMIN_PASSWORD=$adminPassword
SESSION_SECRET=$sessionSecret
"@ | Set-Content -LiteralPath $envFile -Encoding utf8
Write-Host "Local database is ready. Administrator password: $adminPassword" -ForegroundColor Green
Write-Host 'Save that password somewhere private; it is stored in this local .env file.' -ForegroundColor Yellow

