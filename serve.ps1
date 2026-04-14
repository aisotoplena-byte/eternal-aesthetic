$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:8888/")
$listener.Start()
Write-Host "Server running on http://localhost:8888"
while($listener.IsListening){
    $context = $listener.GetContext()
    $path = $context.Request.Url.LocalPath
    if($path -eq "/"){$path="/index.html"}
    $filePath = Join-Path "c:\Users\bairu\OneDrive\Desktop\Lena\GoGoCart" $path.TrimStart("/")
    if(Test-Path $filePath){
        $bytes=[System.IO.File]::ReadAllBytes($filePath)
        $ext=[System.IO.Path]::GetExtension($filePath)
        $ct = switch($ext){
            ".html"{"text/html"}
            ".css"{"text/css"}
            ".js"{"application/javascript"}
            default{"application/octet-stream"}
        }
        $context.Response.ContentType=$ct
        $context.Response.OutputStream.Write($bytes,0,$bytes.Length)
    } else {
        $context.Response.StatusCode=404
    }
    $context.Response.Close()
}
