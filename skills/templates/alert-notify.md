# 告警通知模板

## 单条告警
```
<at user_id="ou_a6ba9bee114ccb5b952c89be5f033e86">贾若</at> {告警类型}，VIN: {vin}{，版本: {version}}
```

## 多条相同告警
```
<at user_id="ou_a6ba9bee114ccb5b952c89be5f033e86">贾若</at> {告警类型} x{count}，VIN: {vin_list}
```
