const messagearray = [];

const sessionId = crypto.randomUUID();
function Sendmessage(event) {
  
  event.preventDefault();
  // console.log(messagearray);
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");
  
  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: JSON.stringify({
        message: document.getElementById("textUserInput").value,
        sessionId: sessionId
    })
  };
  
  let botmessage = "";
  

  fetch("/api/chat", requestOptions)
  .then((response) => response.json())
  .then((result) => {
    botmessage = marked.parse(result.reply);
    // document.getElementById("botMessage").innerHTML=botmessage;
    
    let textUserInput = document.getElementById("textUserInput").value
    document.getElementById("textUserInput").value="";
      
      const messageOb = {
        textUserInput: textUserInput,
        botMessage: botmessage
      };
      messagearray.push(messageOb);

      // document.getElementById("userMessage").innerHTML = textUserInput;

      displayMessages();
      document.getElementById("loardMessage").innerHTML = "";
      
      for (let i = 0; i < messagearray.length; i++) {
        document.getElementById("loardMessage").innerHTML += `
        <div class="alert theme-secondary col-6 ms-auto me-3 d-grid" style="color: white; max-width : fit-content ;" role="alert">
        <p>${messagearray[i].textUserInput}</p>
        </div>
        
        <div class="d-flex">
        <img src="robot.png" height="40px"><div class="alert theme-secondary col-8 ms-3 mt-5 mb-5 d-grid" style="color: white; max-width : fit-content;" role="alert">
        <p>${messagearray[i].botMessage}</p>
        </div>
        </div>` 
      }
    })
  }