# Takes the crop photos from public/images, puts them into the project, makes them small,
# writes src/data/cropPhotos.js (the list the page uses),
# and keeps the big originals in original-photos (not published).

Add-Type -AssemblyName System.Drawing

$images = Join-Path $PSScriptRoot 'public\images'
$originals = Join-Path $PSScriptRoot 'original-photos'
$categoryPhotos = 'paddy.jpg', 'field-crops.jpg', 'vegetables.jpg', 'root-crops.jpg', 'leafy.jpg', 'fruits.jpg'
$target = Join-Path $PSScriptRoot 'public\images\crops'
$listFile = Join-Path $PSScriptRoot 'src\data\cropPhotos.js'
New-Item -ItemType Directory -Force -Path $target, $originals | Out-Null

# Each line: name on the card ; file name to look for ; second choice
$crops = @"
Paddy;Paddy
Finger millet;Finger millet
Maize;Maize
Big Onion;Big Onion
Cluster Onion;Cluster Onion
Chilli;Chilli
Black Gram;Black Gram
Cowpea;Cowpea
Green gram;Green gram
Soya Bean;Soya Bean
Horse gram;Horse gram
Gingerlly;Gingerlly
Ground nut;Ground nut
Ginger;Ginger
Turmeric;Turmeric
Bitter gourd;Bitter gourd
Brinjal;Brinjal
Yard Long bean (Bush Type);Yard Long bean (Bush Type)
Cucumber;Cucumber
Drumstick;Drumstick
Elabatu;Elabatu
Kekiri;Kekiri
Yard Long Bean;Yard Long Bean
Luffa;Luffa
Okra;Okra
Pumpkin;Pumpkin
Snake gourd;Snake gourd
Thibbatu;Thibbatu
Thumbakaravila;Thumbakaravila
Wing bean;Wing bean
Ash Plantain;Ash Plantain
Ash Pumpkin;Ash Pumpkin
Beans;Beans
Beet Roots;Beet Roots
Bellpepper;Bellpepper
Cabbage;Cabbage
Capsicum;Capsicum
Carrot;Carrot
Cauliflower;Cauliflower
Gherkin;Gherkin
Knolkhol;Knolkhol
Leeks;Leeks
Raddish;Raddish
Tomato;Tomato
Potato;Potato
Elephant Foot Yam;Elephant Foot Yam
Innala;Innala
Kiriala;Kiriala
Manioc/ Cassava;Manioc/ Cassava
Sweet Potato;Sweet Potato
Dioscorea/ Wel ala;Dioscorea/ Wel ala
Raja ala;Raja ala
Kohila|Root & Tuber Crops;Kohila
Thampala;Thampala
Kangkung;Kangkung
Mukunuwenna;Mukunuwenna
Other Leafy Vegetables;Other Leafy Vegetables
Sarana;Sarana
Spinach;Spinach
Kohila|Leafy Vegetables;Kohila dalu;Kohila
Gotukola;Gotukola
Kathuru Murunga;Kathuru Murunga
Leafy Cabbage;Leafy Cabbage
Annona/Anoda;Annona/Anoda
Avocado;Avocado
Banana;Banana
Dragon Fruit;Dragon Fruit
Durian;Durian
Grapes;Grapes
Guava;Guava
Jak Fruits;Jak Fruits
Lemon;Lemon
Lime;Lime
Mandarin;Mandarin
Mango;Mango
Mangosteen;Mangosteen
Naran;Naran
Nelli / Amla;Nelli;Amla
Orange;Orange
Papaw;Papaw
Passion Fruit;Passion Fruit
Pears;Pears
Pineapple;Pineapple
Pomegranate;Pomegranate
Rambutan;Rambutan
Water Melon;Water Melon
Wood Apple;Wood Apple
Beli;Beli
Bignary (Karawala Kabilla);Bignary (Karawala Kabilla)
Ceylon Olive;Ceylon Olive
Himbutu;Himbutu
Jambola;Jambola
Lansone (Gaduguda);Lansone (Gaduguda)
Laulu / Yellow Sapota;Laulu;Yellow Sapota
Lovi;Lovi
Madan;Madan
Masan;Masan
Mora;Mora
Rose apple;Rose apple
Sapida (Sapadilla) / Sapota;Sapota;Sapida (Sapadilla)
Star fruit;Star fruit
Ugurassa;Ugurassa
Velvet Tamarind;Velvet Tamarind
"@

# Compare names without spaces, brackets or capital letters
function Get-Key($text) { ($text -replace '[^A-Za-z0-9]', '').ToLower() }

$extension = '\.(jpe?g|jfif|png|webp|avif)$'
$found = @{}
@(Get-ChildItem -LiteralPath $originals -File) + @(Get-ChildItem -LiteralPath $images -File) |
  Where-Object { $_.Name -match $extension } |
  Sort-Object LastWriteTime |
  ForEach-Object {
    $base = $_.Name
    while ($base -match $extension) { $base = $base -replace $extension, '' }
    $found[(Get-Key $base)] = $_
  }

$lines = @()
$missing = @()
foreach ($row in ($crops -split "`n")) {
  $parts = $row.Trim() -split ';'
  $name = $parts[0]
  $file = $null
  foreach ($choice in $parts[1..($parts.Count - 1)]) {
    if (-not $file) { $file = $found[(Get-Key $choice)] }
  }
  if (-not $file) { $missing += $name; continue }

  $slug = (($name.ToLower() -replace '[^a-z0-9]+', '-').Trim('-'))
  try {
    $bytes = [IO.File]::ReadAllBytes($file.FullName)
    $source = [Drawing.Image]::FromStream([IO.MemoryStream]::new($bytes))
    # Turn phone photos the right way up
    if ($source.PropertyIdList -contains 274) {
      switch ($source.GetPropertyItem(274).Value[0]) {
        3 { $source.RotateFlip('Rotate180FlipNone') }
        6 { $source.RotateFlip('Rotate90FlipNone') }
        8 { $source.RotateFlip('Rotate270FlipNone') }
      }
    }
    $width = [Math]::Min(480, $source.Width)
    $height = [int]($source.Height * $width / $source.Width)
    $small = [Drawing.Bitmap]::new($width, $height)
    $graphics = [Drawing.Graphics]::FromImage($small)
    $graphics.Clear([Drawing.Color]::White)
    $graphics.InterpolationMode = 'HighQualityBicubic'
    $graphics.DrawImage($source, 0, 0, $width, $height)
    $newName = "$slug.jpg"
    $small.Save((Join-Path $target $newName), [Drawing.Imaging.ImageFormat]::Jpeg)
    $graphics.Dispose(); $small.Dispose(); $source.Dispose()
  }
  catch {
    # Windows cannot resize some formats (such as WEBP), so copy them as they are
    $newName = $slug + $file.Extension.ToLower()
    Copy-Item -LiteralPath $file.FullName -Destination (Join-Path $target $newName) -Force
  }
  $lines += "  '$name': '/images/crops/$newName',"
}

# Move the big originals out of public, so they are not published
Get-ChildItem -LiteralPath $images -File |
  Where-Object { $_.Name -match $extension -and $categoryPhotos -notcontains $_.Name } |
  Move-Item -Destination $originals -Force

$ignore = Join-Path $PSScriptRoot '.gitignore'
if (-not (Select-String -LiteralPath $ignore -SimpleMatch 'original-photos' -Quiet)) {
  Add-Content -LiteralPath $ignore -Value "`noriginal-photos"
}

$content = @('// Made by add-photos.ps1: one photo for each crop', 'const cropPhotos = {') +
  $lines + @('}', '', 'export default cropPhotos')
Set-Content -LiteralPath $listFile -Value $content -Encoding UTF8

Write-Host "Photos added: $($lines.Count)"
Write-Host "Without their own photo: $($missing.Count)"
$missing | ForEach-Object { Write-Host "  - $_" }
