// 1. 获取DOM元素
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const strengthBar = document.querySelector(".strength-bar");
const strengthLabel = document.getElementById("strength-label");

// 2. 定义字符集
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

// 3. 长度滑块实时更新显示
lengthSlider.addEventListener("input", () => {
    lengthDisplay.textContent = lengthSlider.value;
});

// 4. 生成密码按钮点击事件
generateButton.addEventListener("click", makePassword);

// 5. 生成密码主函数
function makePassword() {
    // 获取用户选择的参数
    const length = Number(lengthSlider.value);
    const includeUppercase = uppercaseCheckbox.checked;
    const includeLowercase = lowercaseCheckbox.checked;
    const includeNumbers = numbersCheckbox.checked;
    const includeSymbols = symbolsCheckbox.checked;

    // 校验：至少选择一种字符类型
    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
        alert("Please select at least one character type.");
        return;
    }

    // 生成密码并更新UI
    const newPassword = createRandomPassword(length, includeUppercase, includeLowercase, includeNumbers, includeSymbols);
    passwordInput.value = newPassword;
    updateStrengthMeter(newPassword);
}

// 6. 随机密码生成逻辑
function createRandomPassword(length, includeUppercase, includeLowercase, includeNumbers, includeSymbols) {
    let allCharacters = "";
    // 根据选择拼接字符集
    if (includeUppercase) allCharacters += uppercaseLetters;
    if (includeLowercase) allCharacters += lowercaseLetters;
    if (includeNumbers) allCharacters += numberCharacters;
    if (includeSymbols) allCharacters += symbolCharacters;

    // 生成随机密码
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password += allCharacters[randomIndex];
    }
    return password;
}

// 7. 更新密码强度指示器
function updateStrengthMeter(password) {
    const passwordLength = password.length;
    // 正则校验密码包含的字符类型
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSymbols = /[!@#$%^&*()-_=+[\]{}|;:,.<>?]/.test(password);

    // 计算强度分数（满分100）
    let strengthScore = 0;
    // 长度得分：最长40分（20位密码满额）
    strengthScore += Math.min(passwordLength * 2, 40);
    // 字符类型得分：每种15分，最多60分
    if (hasUppercase) strengthScore += 15;
    if (hasLowercase) strengthScore += 15;
    if (hasNumbers) strengthScore += 15;
    if (hasSymbols) strengthScore += 15;
    // 短密码（<8位）强度上限40分
    if (passwordLength < 8) {
        strengthScore = Math.min(strengthScore, 40);
    }

    // 确保得分在5%-100%之间（避免进度条过短或溢出）
    const safeScore = Math.max(5, Math.min(100, strengthScore));
    strengthBar.style.width = `${safeScore}%`;

    // 根据得分设置强度标签和颜色
    let barColor = "";
    let strengthText = "";
    if (strengthScore < 40) {
        barColor = "#fc8181"; // 弱：红色
        strengthText = "Weak";
    } else if (strengthScore < 70) {
        barColor = "#fbd38d"; // 中：黄色
        strengthText = "Medium";
    } else {
        barColor = "#68d391"; // 强：绿色
        strengthText = "Strong";
    }

    strengthBar.style.backgroundColor = barColor;
    strengthLabel.textContent = `Strength: ${strengthText}`;
}

// 8. 复制密码功能
copyButton.addEventListener("click", () => {
    // 密码为空时不执行复制
    if (!passwordInput.value) return;

    // 复制到剪贴板
    navigator.clipboard
        .writeText(passwordInput.value)
        .then(() => showCopySuccess()) // 复制成功反馈
        .catch((error) => console.log("Could not copy:", error));
});

// 9. 复制成功的UI反馈（图标变色+切换）
function showCopySuccess() {
    // 切换图标为"对勾"并变绿
    copyButton.classList.remove("far", "fa-copy");
    copyButton.classList.add("fas", "fa-check");
    copyButton.style.color = "#48bb78";

    // 1.5秒后恢复原图标和颜色
    setTimeout(() => {
        copyButton.classList.remove("fas", "fa-check");
        copyButton.classList.add("far", "fa-copy");
        copyButton.style.color = "";
    }, 1500);
}

// 10. 页面加载时自动生成初始密码
window.addEventListener("DOMContentLoaded", makePassword);