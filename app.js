function Sendmessage() {

  const myHeaders = new Headers();
  myHeaders.append("Authorization", "***");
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

  fetch("https://api.groq.com/openai/v1/responses", requestOptions)
    .then((response) => response.json())
    .then((result) => {
      document.getElementById("botMessage").innerHTML = marked.parse(result.output[1].content[0].text);
    })

  let textUserInput = document.getElementById("textUserInput").value
  document.getElementById("userMessage").innerHTML=textUserInput;
  
  let botMessage = document.getElementById("botMessage").value
  document.getElementById("botMessage").innerHTML=botMessage;

  const messagearray = [];
  
  const messageOb = {
    textUserInput : textUserInput,
    botMessage : botMessage
  };










}