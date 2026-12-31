# Start the local demonstration. Existing credentials are preserved.
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)

function New-AidNexusSecret {
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
    try {
        $bytes = New-Object byte[] 32
        $rng.GetBytes($bytes)
        return [BitConverter]::ToString($bytes).Replace('-','').ToLowerInvariant()
    } finally { $rng.Dispose() }
}

if (!(Test-Path .env)) { New-Item .env -ItemType File | Out-Null }
$settings = ConvertFrom-StringData (Get-Content -Raw .env | Out-String)
foreach ($name in 'DB_PASSWORD','JWT_SECRET','ADMIN_EMAIL','ADMIN_PASSWORD','LOCAL_INBOX_PASSWORD','GRAFANA_PASSWORD') {
    if (!$settings[$name]) {
        $value = if ($name -eq 'ADMIN_EMAIL') { 'admin@aidnexus.test' } else { New-AidNexusSecret }
        Add-Content .env "$name=$value" -Encoding ascii
        $settings[$name]=$value
    }
}
if (!(Test-Path .scrape-key)) {
    [IO.File]::WriteAllText((Join-Path (Get-Location) '.scrape-key'),(New-AidNexusSecret))
}
if (!(Test-Path .mail-auth)) {
    Set-Content .mail-auth ("local:"+$settings.LOCAL_INBOX_PASSWORD) -Encoding ascii
}
$files = @('-f','compose.yaml','-f','compose.extras.yaml')
if ($settings.OSM_FILE) { $files += @('-f','compose.roads.yaml') }
docker compose @files up --build -d
if ($LASTEXITCODE -ne 0) { throw 'Compose startup failed' }
for ($attempt=0; $attempt -lt 90; $attempt++) {
    try {
        if ((Invoke-RestMethod 'http://127.0.0.1:8080/actuator/health' -TimeoutSec 3).status -eq 'UP') {
            Write-Output 'AidNexus API ready at http://127.0.0.1:8080'
            return
        }
    } catch { Write-Verbose 'Waiting for API' }
    Start-Sleep -Seconds 2
}
throw 'Check docker compose logs api'
