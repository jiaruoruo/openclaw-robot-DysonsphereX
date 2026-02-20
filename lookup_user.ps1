$appId = "cli_a90d40524b211bc0"
$appSecret = "3BhT5NJsPDrJ73mVPzeAUhQIAtug7fx4"

$tokenBody = @{app_id=$appId; app_secret=$appSecret} | ConvertTo-Json
$tokenResp = Invoke-RestMethod -Uri "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal" -Method Post -ContentType "application/json" -Body $tokenBody
$token = $tokenResp.tenant_access_token
Write-Output "Token obtained"

$headers = @{Authorization="Bearer $token"; "Content-Type"="application/json"}
$lookupBody = @{emails=@("hanbo@lixiang.com")} | ConvertTo-Json
$userResp = Invoke-RestMethod -Uri "https://open.feishu.cn/open-apis/contact/v3/users/batch_get_id?user_id_type=open_id" -Method Post -Headers $headers -Body $lookupBody
$userResp | ConvertTo-Json -Depth 5
