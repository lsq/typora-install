## crack.js 激活说明
```sh
npm init -y
npm install asar chalk@4 readline-sync @electron/fuses winreg # windows 下需要winreg , linux不需要
node crack.js
```

```mermaid
flowchart TD
    O[安装Typora] --> GM[获取机器码]
    GM --> A

    A["破解脚本（只需运行一次）\n`crack-minimal-fix.js`"] --> B["解包 app.asar → app/"]
    A --> BF[备份原始文件到app.bak]
    A --> C["修改 Typora.exe Fuse 配置"]

    subgraph HK [注入Hook代码]
        direction TB
        HK1["• fs 重定向 Hook"]
        HK2["• crypto 解密 Hook"]
        HK3["• HTTPS 协议拦截"]
        HK4["• 注册表周期性修复"]
    end

    A --> HK
    A --> RE[初始化注册表（仅Windows）]

    B --> E
    BF --> E
    C --> E
    HK --> E
    RE --> E

    E["之后每次启动 Typora"]
    E --> F["Typora.exe → 加载 app/launch.dist.js（已含 Hook）→ Hook 自动生效"]
    F --> IP[离线激活输入任意注册码]
    
    classDef rightNode fill:#f9f,stroke:#333;
    class RE rightNode;
    class HK4 rightNode;
```

#### Windows/Linux

1. linux下激活不需要像windows那样定时的往注册表写入Slicense和IDate;
2. 手动修改 IDate（install date） 时间。
    win10 版本在注册表 HKCU\Software\Typora\IDate。
    linux 版本在 ~/.config/typora/{hash_machine_id} 文件里面。文件格式只是将 json 文件的 ascii 每个字节编成 16 进制文本保存。用
    Buffer.from(dataStr, 'hex').toString() 就可以解码。单独改这里貌似也会有问题的，
    `xxd -r -p hash_machine_id`也可以直接查看内容
    
    ```config
    {{- /* chezmoi:encode jq -S -c $source | xxd -p -c0 */ -}}
    {{- /* chezmoi:dencode xxd -r -p $target | jq -S . */ -}}
    hexencodedstringhere
    ```
3. 因为会用 ~/.config/typora/profile.data 文件的创建时间恢复 IDate。不过由于时间校验对linux版本的bug存在，似乎不用改，也可以一直免费用。
对于在linux下修改文件创建日期(birthtime)，一个可靠的方案是：使用date --set修改系统日期，然后复制profile.data，再改回来日期。
4. hash_machine_id是由软件激活是生成的hash，使用base64解码后，是一个json字符串, ~/.config/Typora/{hash_machine_id}文件名由json字符串的fingerprint(atobMachineCode.i)


### 参考
1. [Typora 1.12.4激活](https://linux.do/t/topic/1553151?__cf_chl_tk=4hRzwWCJvoud8mBWoKmA3c.XhmreIRqzwhOJIOz5z9k-1775981701-1.0.1.1-jM7dCV.c5sWzSFkJ_mXKOJn_bqTxhLnGkqTThxdzaoQ)
2. [Typora v1.12.4 安全分析：反反调试与激活劫持](https://www.52pojie.cn/forum.php?mod=viewthread&tid=2084047&extra=page%3D1&page=1)
3. [setting changing the ctime or change time attribute on a file](https://stackoverflow.com/questions/16126992/setting-changing-the-ctime-or-change-time-attribute-on-a-file/17066309#17066309)
4. [typora保护机制与注册逆向分析](http://www.yxfzedu.com/article/838)
5. [typora config transform](https://github.com/twpayne/chezmoi/discussions/2657)
