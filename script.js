const res = document.getElementById('result');
const hist = document.getElementById('history');


function toggleMode() {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
}


function input(v) {
    if(res.innerText === "0") {
        res.innerText = v;
    } else {
        res.innerText += v;
    }
    
    // Add pop animation on click
    res.style.transform = "scale(1.05)";
    setTimeout(() => res.style.transform = "scale(1)", 100);
}


function clearAll() {
    res.innerText = "0";
    hist.innerText = "";
}


function del() {
    res.innerText = res.innerText.slice(0, -1) || "0";
}


function solve() {
    try {
        let formula = res.innerText.replace('÷', '/').replace('×', '*');
        let result = math.evaluate(formula);
        
        hist.innerText = res.innerText + " =";
        
       
        if (!Number.isInteger(result)) {
            result = result.toFixed(4);
        }
        
        res.innerText = result;
    } catch(e) {
        res.innerText = "Error";
        setTimeout(clearAll, 1500);
    }
}