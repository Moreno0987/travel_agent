$content = Get-Content "src\components\Tours.tsx" -Raw
$lines = @(27, 58, 196, 199)
foreach ($ln in $lines) {
    $line = ($content -split "`n")[$ln - 1]
    Write-Host "=== Line $ln ==="
    $chars = $line.ToCharArray()
    for ($i = 0; $i -lt $chars.Length; $i++) {
        $c = $chars[$i]
        $code = [int]$c
        if ($code -gt 127) {
            Write-Host "  Position $i : char='$c' codepoint=U+$($code.ToString('X4'))"
        }
    }
}
