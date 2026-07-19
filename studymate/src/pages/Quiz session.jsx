import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function QuizSession() {
  const location = useLocation();

  const { subject, topic, difficulty, questionCount } =
    location.state || {};

  const questions = [
    {
      question: "What is JVM?",
      options: [
        "Java Virtual Machine",
        "Java Variable Method",
        "Java Vendor Machine",
        "None"
      ],
      answer: "Java Virtual Machine"
    },
    {
      question: "Which keyword is used for inheritance?",
      options: [
        "implement",
        "extends",
        "inherit",
        "super"
      ],
      answer: "extends"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      alert(`Quiz Completed! Score: ${score + (option === questions[currentQuestion].answer ? 1 : 0)}`);
    }
  };

  return (
    <div className="quiz-page">

      <h1>{subject} Quiz</h1>

      <p>
        Topic: {topic} | Difficulty: {difficulty}
      </p>

      <div className="quiz-card">

        <h2>
          Question {currentQuestion + 1}
        </h2>

        <p>
          {questions[currentQuestion].question}
        </p>

        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            className="option-btn"
          >
            {option}
          </button>
        ))}

      </div>

    </div>
  );
}

export default QuizSession;