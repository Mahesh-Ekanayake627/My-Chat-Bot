const messagearray = [];

function Sendmessage() {
  
  event.preventDefault();
  // console.log(messagearray);
  const myHeaders = new Headers();
  myHeaders.append("Authorization", "Bearer ");
  myHeaders.append("Content-Type", "application/json");
  myHeaders.append("Cookie", "__cf_bm=W.PjJkGzMotcjDRzDwifZyCJwXoc6XkMpbu3rdvO30o-1795073695.2935297-1.0.1.1-gA2TrloqQwpOuLVr6PwWnyk1sGMqORVnXp6I4uzVm257oeG1I6Yd4p7YGJz4KxjbxYy0ofKAnQklppqVw1CJklhxnF3CI5F31FgCewzRe7s_b19tGP4uhnGoW1ABm58G");
  
  const raw = JSON.stringify({
    "model": "openai/gpt-oss-20b",
    "input": document.getElementById("textUserInput").value
  });
  
  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow"
  };
  
  let botmessage = "";
  
  fetch("https://api.groq.com/openai/v1/responses", requestOptions)
  .then((response) => response.json())
  .then((result) => {
    botmessage = marked.parse(result.output[1].content[0].text);
    // document.getElementById("botMessage").innerHTML=botmessage;
    
    let textUserInput = document.getElementById("textUserInput").value
    document.getElementById("textUserInput").value="";
      
      const messageOb = {
        textUserInput: textUserInput,
        botMessage: botmessage
      };
      messagearray.push(messageOb);

      // document.getElementById("userMessage").innerHTML = textUserInput;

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