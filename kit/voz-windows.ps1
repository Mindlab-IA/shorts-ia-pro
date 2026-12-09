# shorts-ia-pro — genera la voz de un guion con la voz de Windows (sin internet, sin cuentas).
#   uso:  powershell -ExecutionPolicy Bypass -File kit-pro/kit/voz-windows.ps1 videos/<tema> [-Voz "Sabina"] [-Velocidad 1]
#   lee   videos/<tema>/guion.txt   (el guion tal cual: una idea por línea; las líneas vacías son pausas largas)
#   crea  videos/<tema>/audio.wav   (lo que el resto del proceso transcribe y anima)
# Sirve para PROBAR el proceso o hacer borradores: la voz del sistema suena robótica. Para publicar, usa tu voz grabada
# o una voz generada (ElevenLabs, voicebox con core/voice.ts...) y deja el archivo como videos/<tema>/audio.wav o .mp3.
param(
  [Parameter(Mandatory = $true, Position = 0)][string]$Carpeta,
  [string]$Voz = "",
  [int]$Velocidad = 1
)
$ErrorActionPreference = "Stop"
$guion = Join-Path $Carpeta "guion.txt"
if (-not (Test-Path $guion)) { Write-Error "No existe $guion (pon ahí el texto del guion)"; exit 1 }
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voces = $s.GetInstalledVoices() | ForEach-Object { $_.VoiceInfo }
$elegida = if ($Voz) { $voces | Where-Object { $_.Name -like "*$Voz*" } | Select-Object -First 1 } else { $voces | Where-Object { $_.Culture.Name -like "es-*" } | Select-Object -First 1 }
if (-not $elegida) { Write-Error ("No hay una voz en español instalada. Voces: " + (($voces | ForEach-Object { $_.Name }) -join ", ")); exit 1 }
$s.SelectVoice($elegida.Name)
$s.Rate = $Velocidad
$texto = Get-Content $guion -Raw -Encoding UTF8
# SSML: pausa corta entre líneas y una larga en las líneas vacías
$cuerpo = ($texto -split "`r?`n" | ForEach-Object {
  $l = $_.Trim()
  if ($l) { [System.Security.SecurityElement]::Escape($l) + '<break time="250ms"/>' } else { '<break time="600ms"/>' }
}) -join " "
$ssml = "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='$($elegida.Culture.Name)'><break time='400ms'/>$cuerpo<break time='900ms'/></speak>"
$tmp = Join-Path $Carpeta "voz-sistema.wav"
$s.SetOutputToWaveFile($tmp)
$s.SpeakSsml($ssml)
$s.SetOutputToNull(); $s.Dispose()
# a 48 kHz mono, como espera el resto del proceso
& ffmpeg -y -v error -i $tmp -ac 1 -ar 48000 (Join-Path $Carpeta "audio.wav")
Remove-Item $tmp
Write-Output "audio.wav listo con la voz $($elegida.Name) -> $(Join-Path $Carpeta 'audio.wav')"
