document.addEventListener("DOMContentLoaded", function() {
    const inputs = document.querySelectorAll("input, select");
    const goodBtn = document.getElementById("fillGood");
    const riskBtn = document.getElementById("fillRisk");
  
    // Data Contoh Aman
    const good = {
      LIMIT_BAL:200000, SEX:1, EDUCATION:2, MARRIAGE:1, AGE:35,
      PAY_0:0, PAY_1:0, PAY_2:0, PAY_3:0, PAY_4:0, PAY_5:0, PAY_6:0,
      BILL_AMT1:50000, BILL_AMT2:48000, BILL_AMT3:46000, BILL_AMT4:44000, BILL_AMT5:42000, BILL_AMT6:40000,
      PAY_AMT1:20000, PAY_AMT2:20000, PAY_AMT3:20000, PAY_AMT4:20000, PAY_AMT5:20000, PAY_AMT6:20000
    };
  
    // Data Contoh Berisiko
    const risk = {
      LIMIT_BAL:100000, SEX:2, EDUCATION:2, MARRIAGE:2, AGE:28,
      PAY_0:2, PAY_1:2, PAY_2:3, PAY_3:2, PAY_4:1, PAY_5:0, PAY_6:0,
      BILL_AMT1:80000, BILL_AMT2:85000, BILL_AMT3:90000, BILL_AMT4:95000, BILL_AMT5:100000, BILL_AMT6:105000,
      PAY_AMT1:0, PAY_AMT2:0, PAY_AMT3:1000, PAY_AMT4:500, PAY_AMT5:0, PAY_AMT6:0
    };
  
    function fill(data) {
      inputs.forEach(el => {
        if (data[el.name] !== undefined) {
          el.value = data[el.name];
        }
      });
    }
  
    goodBtn.addEventListener("click", () => fill(good));
    riskBtn.addEventListener("click", () => fill(risk));
  });
  