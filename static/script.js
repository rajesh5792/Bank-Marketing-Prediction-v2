document
    .getElementById("predictionForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const data = {

            age: Number(document.getElementById("age").value),

            job: document.getElementById("job").value,
            marital: document.getElementById("marital").value,
            education: document.getElementById("education").value,
            default: document.getElementById("default").value,
            housing: document.getElementById("housing").value,
            loan: document.getElementById("loan").value,
            contact: document.getElementById("contact").value,
            month: document.getElementById("month").value,
            day_of_week: document.getElementById("day_of_week").value,

            duration: Number(document.getElementById("duration").value),
            campaign: Number(document.getElementById("campaign").value),
            pdays: Number(document.getElementById("pdays").value),
            previous: Number(document.getElementById("previous").value),

            poutcome: document.getElementById("poutcome").value,

            emp_var_rate:
                Number(document.getElementById("emp_var_rate").value),

            cons_price_idx:
                Number(document.getElementById("cons_price_idx").value),

            cons_conf_idx:
                Number(document.getElementById("cons_conf_idx").value),

            euribor3m:
                Number(document.getElementById("euribor3m").value),

            nr_employed:
                Number(document.getElementById("nr_employed").value)
        };


        const response = await fetch("/predict", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        });


        const result = await response.json();


        if (response.ok) {

            const percentage =
                (result.probability * 100).toFixed(2);

            document.getElementById("result").innerHTML = `
                <h2>Prediction: ${result.prediction}</h2>
                <p>Confidence: ${percentage}%</p>
            `;

        } else {

            document.getElementById("result").innerHTML = `
                <p>Prediction failed.</p>
                <pre>${JSON.stringify(result, null, 2)}</pre>
            `;
        }

    });