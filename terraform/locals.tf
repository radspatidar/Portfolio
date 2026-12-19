locals {
  build_path = "${path.module}/../dist"

  mime_types = {
    html  = "text/html"
    css   = "text/css"
    js    = "application/javascript"
    mjs   = "application/javascript"
    json  = "application/json"
    png   = "image/png"
    jpg   = "image/jpeg"
    jpeg  = "image/jpeg"
    gif   = "image/gif"
    svg   = "image/svg+xml"
    ico   = "image/x-icon"
    txt   = "text/plain"
    pdf   = "application/pdf"
    webp  = "image/webp"
    avif  = "image/avif"
    woff  = "font/woff"
    woff2 = "font/woff2"
    ttf   = "font/ttf"
    otf   = "font/otf"
    map   = "application/json"
    xml   = "application/xml"
  }
}