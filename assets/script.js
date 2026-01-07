function checkQuiz() {
  let score = 0;

  // Question 1
  if (document.getElementById("q1correct").checked) {
    score++;
    document.getElementById("q1linux").style.color = "blue";
  } else {
    if (document.getElementById("q1windows").querySelector("input").checked) {
      document.getElementById("q1windows").style.color = "red";
    }
    if (document.getElementById("q1mac").querySelector("input").checked) {
      document.getElementById("q1mac").style.color = "red";
    }
    document.getElementById("q1linux").style.color = "green";
  }

  // Question 2
  if (document.getElementById("q2correct").checked) {
    score++;
    document.getElementById("q2mac").style.color = "blue";
  } else {
    if (document.getElementById("q2windows").querySelector("input").checked) {
      document.getElementById("q2windows").style.color = "red";
    }
    if (document.getElementById("q2android").querySelector("input").checked) {
      document.getElementById("q2android").style.color = "red";
    }
    document.getElementById("q2mac").style.color = "green";
  }

  // Question 3
  if (document.getElementById("q3correct").checked) {
    score++;
    document.getElementById("q3linux").style.color = "blue";
  } else {
    if (document.getElementById("q3windows").querySelector("input").checked) {
      document.getElementById("q3windows").style.color = "red";
    }
    if (document.getElementById("q3mac").querySelector("input").checked) {
      document.getElementById("q3mac").style.color = "red";
    }
    document.getElementById("q3linux").style.color = "green";
  }

  // Question 4
  if (document.getElementById("q4correct").checked) {
    score++;
    document.getElementById("q4microsoft").style.color = "blue";
  } else {
    if (document.getElementById("q4apple").querySelector("input").checked) {
      document.getElementById("q4apple").style.color = "red";
    }
    if (document.getElementById("q4ibm").querySelector("input").checked) {
      document.getElementById("q4ibm").style.color = "red";
    }
    document.getElementById("q4microsoft").style.color = "green";
  }

  // Question 5
  if (document.getElementById("q5correct").checked) {
    score++;
    document.getElementById("q5linux").style.color = "blue";
  } else {
    if (document.getElementById("q5windows").querySelector("input").checked) {
      document.getElementById("q5windows").style.color = "red";
    }
    if (document.getElementById("q5mac").querySelector("input").checked) {
      document.getElementById("q5mac").style.color = "red";
    }
    document.getElementById("q5linux").style.color = "green";
  }

  // Question 6
  if (document.getElementById("q6correct").checked) {
    score++;
    document.getElementById("q6windows").style.color = "blue";
  } else {
    if (document.getElementById("q6linux").querySelector("input").checked) {
      document.getElementById("q6linux").style.color = "red";
    }
    if (document.getElementById("q6mac").querySelector("input").checked) {
      document.getElementById("q6mac").style.color = "red";
    }
    document.getElementById("q6windows").style.color = "green";
  }

  // Question 7
  if (document.getElementById("q7correct").checked) {
    score++;
    document.getElementById("q7android").style.color = "blue";
  } else {
    if (document.getElementById("q7ios").querySelector("input").checked) {
      document.getElementById("q7ios").style.color = "red";
    }
    if (document.getElementById("q7wm").querySelector("input").checked) {
      document.getElementById("q7wm").style.color = "red";
    }
    document.getElementById("q7android").style.color = "green";
  }

  // Question 8
  if (document.getElementById("q8correct").checked) {
    score++;
    document.getElementById("q8mac").style.color = "blue";
  } else {
    if (document.getElementById("q8linux").querySelector("input").checked) {
      document.getElementById("q8linux").style.color = "red";
    }
    if (document.getElementById("q8windows").querySelector("input").checked) {
      document.getElementById("q8windows").style.color = "red";
    }
    document.getElementById("q8mac").style.color = "green";
  }

  // Question 9
  if (document.getElementById("q9correct").checked) {
    score++;
    document.getElementById("q9linux").style.color = "blue";
  } else {
    if (document.getElementById("q9windows").querySelector("input").checked) {
      document.getElementById("q9windows").style.color = "red";
    }
    if (document.getElementById("q9mac").querySelector("input").checked) {
      document.getElementById("q9mac").style.color = "red";
    }
    document.getElementById("q9linux").style.color = "green";
  }

  // Question 10
  if (document.getElementById("q10correct").checked) {
    score++;
    document.getElementById("q10ios").style.color = "blue";
  } else {
    if (document.getElementById("q10android").querySelector("input").checked) {
      document.getElementById("q10android").style.color = "red";
    }
    if (document.getElementById("q10windows").querySelector("input").checked) {
      document.getElementById("q10windows").style.color = "red";
    }
    document.getElementById("q10ios").style.color = "green";
  }

  // Show result under quiz
  document.getElementById("result").innerHTML =
    "You got " + score + " / 10 correct.";

  // Show message according to score
  if (score === 10) {
    alert("Excellent!!! You got a perfect score 🎉");
  } else if (score >= 7) {
    alert("Great job! Keep it up!");
  } else if (score >= 4) {
    alert("Not bad, Review and try again!");
  } else {
    alert("Don’t give up practice more!");
  }

  // Disable radios
  let radios = document.querySelectorAll("input[type=radio]");
  for (let i = 0; i < radios.length; i++) {
    radios[i].disabled = true;
  }
}

document.getElementById("submitBtn").onclick = checkQuiz;