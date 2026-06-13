
        // Select all buttons on the page
let buttons = document.querySelectorAll("button");
document.querySelector("#inputbox").value = "";

// Loop through each button and add a click event listener
buttons.forEach(button  => {
    button.addEventListener('click', (e) => {
        // console.log("hello");
        // console.log('Button value:', e.target.value || 'No value attribute');


        let x = e.target.value;

        if(x == "="){
            let exp =  document.querySelector("#inputbox").value;
            // console.log(exp);
            let result  =  eval(exp);
            // console.log(result);
            document.querySelector("#inputbox").value  = result;
        }else if(x == 'all_clear'){
            document.querySelector("#inputbox").value  = "";
        }else if(x == 'step_clear'){
            if ( document.querySelector("#inputbox").value.length > 1) {
                document.querySelector("#inputbox").value =  document.querySelector("#inputbox").value.slice(0, -1);
        } else {
            document.querySelector("#inputbox").value= '';
        }
        }
        else{
            document.querySelector("#inputbox").value += x;
        }
    });
});