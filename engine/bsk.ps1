# bsk helper v3 - dot source this
$env:BSK_AUTO_START = '0'
if (-not $global:SID) { $global:SID = 'YOUR_SESSION_ID' }

$script:BskExe = 'bsk'

function BSync {
    $r = & bsk @('cooperate', 'sync', '--session', $global:SID, '--json') 2>&1 | Out-String
    try { $j = $r | ConvertFrom-Json } catch { throw "sync parse failed: $r" }
    if (-not $j.observation_id) { throw "sync failed: $r" }
    [pscustomobject]@{ Ctx = $j.context_id; Obs = $j.observation_id; Kind = $j.kind; Raw = $r; Json = $j }
}

function BContext {
    $r = & bsk @('cooperate', 'sync', '--session', $global:SID, '--json') 2>&1 | Out-String
    $j = $r | ConvertFrom-Json
    return $j.context_id
}

function BNav([string]$url) {
    $s = BSync
    & bsk @('navigate', '--session', $global:SID, '--context', $s.Ctx, '--observation', $s.Obs, $url) 2>&1 | Out-String
}

# unverified eval: returns raw string result
function BEval([string]$expr, [string]$timeout = '30s') {
    $ctx = BContext
    & bsk @('evaluate', '--session', $global:SID, '--context', $ctx, '--unverified', '--json', '--timeout', $timeout, $expr) 2>&1 | Out-String
}

# unverified eval returning just the value text
function BVal([string]$expr) {
    $raw = BEval $expr
    try {
        $j = $raw | ConvertFrom-Json
        if ($null -ne $j.result) { return $j.result }
        if ($null -ne $j.value) { return $j.value }
        return $raw
    } catch { return $raw }
}

# inject arbitrary JS safely via base64 (avoids all quoting issues)
function BExec([string]$js, [string]$timeout = '30s') {
    $b64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($js))
    $expr = "eval(decodeURIComponent(escape(atob('$b64'))))"
    BEval $expr $timeout
}

function BExecFile([string]$path) {
    BExec (Get-Content -Raw -LiteralPath $path)
}

function BText([string]$js) {
    $raw = BExec $js
    try { $j = $raw | ConvertFrom-Json; if ($null -ne $j.value) { return $j.value } } catch {}
    return $raw
}

function BShot([string]$out) {
    $s = BSync
    & bsk @('screenshot', '--session', $global:SID, '--context', $s.Ctx, '--observation', $s.Obs, '--output', $out) 2>&1 | Out-String
}
