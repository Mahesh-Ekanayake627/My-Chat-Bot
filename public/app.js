const messagearray = [];

function Sendmessage(event) {

  event.preventDefault();
  // console.log(messagearray);
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: JSON.stringify({
      message: document.getElementById("textUserInput").value
    })
  };

  let botmessage = "";


  fetch("/api/chat", requestOptions)
    .then((response) => response.json())
    .then((result) => {
      botmessage = marked.parse(result.reply);
      // document.getElementById("botMessage").innerHTML=botmessage;

      let textUserInput = document.getElementById("textUserInput").value
      document.getElementById("textUserInput").value = "";

      const messageOb = {
        textUserInput: textUserInput,
        botMessage: botmessage
      };
      messagearray.push(messageOb);

      // document.getElementById("userMessage").innerHTML = textUserInput;

      document.getElementById("loardMessage").innerHTML = "";

      for (let i = 0; i < messagearray.length; i++) {
        document.getElementById("loardMessage").innerHTML += `
        <div class="user-message ms-auto">
          <p>${messagearray[i].textUserInput}</p>
        </div>

        <div class="bot-message">
            <img src="robot.png" class="bot-image">

            <div class="bot-text">
            ${messagearray[i].botMessage}
            </div>
        </div>`
      }
    })
}
