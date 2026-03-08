"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { courseData } from "@/lib/courseData";
import { notFound } from "next/navigation";

type Tab = "video" | "theory" | "breathwork" | "asanas" | "quiz" | "tasks";

export default function DayPage({ params }: { params: Promise<{ day: string }> }) {
  const resolvedParams = use(params);
  const dayNum = parseInt(resolvedParams.day, 10);
  const lesson = courseData.find(d => d.day === dayNum);

  const [activeTab, setActiveTab] = useState<Tab>("video");
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [dayCompleted, setDayCompleted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("completedDays");
    if (saved) {
      const days = JSON.parse(saved);
      setCompletedDays(days);
      setDayCompleted(days.includes(dayNum));
    }
    const savedTasks = localStorage.getItem(`tasks_day_${dayNum}`);
    if (savedTasks) setCompletedTasks(JSON.parse(savedTasks));
    const savedQuiz = localStorage.getItem(`quiz_day_${dayNum}`);
    if (savedQuiz) {
      const q = JSON.parse(savedQuiz);
      setQuizAnswers(q.answers || {});
      setQuizSubmitted(q.submitted || {});
    }
  }, [dayNum]);

  if (!lesson) return notFound();

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "video", label: "Видео", icon: "▶" },
    { id: "theory", label: "Теория", icon: "📖" },
    { id: "breathwork", label: "Пранаяма", icon: "🌬" },
    { id: "asanas", label: "Асаны", icon: "🧘" },
    { id: "quiz", label: "Квиз", icon: "✏" },
    { id: "tasks", label: "Задания", icon: "✅" },
  ];

  const toggleTask = (taskId: string) => {
    const updated = completedTasks.includes(taskId)
      ? completedTasks.filter(t => t !== taskId)
      : [...completedTasks, taskId];
    setCompletedTasks(updated);
    localStorage.setItem(`tasks_day_${dayNum}`, JSON.stringify(updated));
  };

  const answerQuiz = (questionId: string, idx: number) => {
    if (quizSubmitted[questionId]) return;
    setQuizAnswers(prev => ({ ...prev, [questionId]: idx }));
    const updated = { ...quizSubmitted, [questionId]: true };
    setQuizSubmitted(updated);
    const updatedAnswers = { ...quizAnswers, [questionId]: idx };
    localStorage.setItem(`quiz_day_${dayNum}`, JSON.stringify({
      answers: updatedAnswers,
      submitted: updated
    }));
  };

  const correctAnswers = lesson.quiz.filter(q => quizAnswers[q.id] === q.correctIndex).length;
  const totalAnswered = Object.keys(quizSubmitted).length;

  const completeDayHandler = () => {
    const updated = completedDays.includes(dayNum)
      ? completedDays
      : [...completedDays, dayNum];
    setCompletedDays(updated);
    setDayCompleted(true);
    localStorage.setItem("completedDays", JSON.stringify(updated));
  };

  const prevDay = dayNum > 1 ? courseData.find(d => d.day === dayNum - 1) : null;
  const nextDay = dayNum < courseData.length ? courseData.find(d => d.day === dayNum + 1) : null;

  const taskProgress = Math.round((completedTasks.length / lesson.tasks.length) * 100);
  const quizProgress = totalAnswered === lesson.quiz.length
    ? Math.round((correctAnswers / lesson.quiz.length) * 100)
    : 0;

  return (
    <div style={{ backgroundColor: "var(--ivory)", minHeight: "100vh" }}>
      {/* Nav */}
      <nav style={{
        backgroundColor: "var(--white)",
        borderBottom: "1px solid var(--sand)",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 40
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", alignItems: "center", height: "60px", gap: "16px" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "15px",
              color: "var(--brown)",
              fontWeight: 500
            }}>SHANTI ISLAND</span>
          </Link>
          <span style={{ color: "var(--sand)" }}>/</span>
          <Link href="/course" style={{ textDecoration: "none" }}>
            <span style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              color: "var(--brown-light)"
            }}>200 YTT</span>
          </Link>
          <span style={{ color: "var(--sand)" }}>/</span>
          <span style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "11px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "var(--terracotta)"
          }}>День {dayNum}</span>

          <div style={{ marginLeft: "auto", display: "flex", gap: "12px", alignItems: "center" }}>
            {dayCompleted && (
              <span style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "11px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "var(--sage-dark)",
                background: "#F0F7F2",
                border: "1px solid var(--sage)",
                padding: "4px 12px",
                borderRadius: "20px"
              }}>Завершён</span>
            )}
            <Link href="/course" style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "var(--brown-medium)",
              textDecoration: "none"
            }}>← Все уроки</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 320px", gap: "0" }}>
        {/* Main content */}
        <div style={{ borderRight: "1px solid var(--sand)" }}>
          {/* Day header */}
          <div style={{
            background: "linear-gradient(135deg, #3D2B1F 0%, #5C4A35 100%)",
            padding: "48px 48px 36px",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", fontSize: "180px", opacity: 0.05,
              fontFamily: "serif", color: "white", top: "-20px", right: "40px"
            }}>{lesson.icon}</div>
            <div style={{ position: "relative" }}>
              <div style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "10px",
                letterSpacing: "4px",
                textTransform: "uppercase",
                color: "var(--terracotta)",
                marginBottom: "12px"
              }}>День {lesson.day} · {lesson.duration} · {lesson.level}</div>
              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "white",
                fontWeight: 400,
                marginBottom: "8px"
              }}>{lesson.icon} {lesson.title}</h1>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "22px",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.7)",
                marginBottom: "16px"
              }}>{lesson.subtitle}</div>
              <div style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "rgba(196, 149, 106, 0.9)"
              }}>{lesson.theme}</div>

              {/* Intention */}
              <div style={{
                marginTop: "24px",
                padding: "16px 24px",
                background: "rgba(255,255,255,0.08)",
                borderLeft: "3px solid var(--terracotta)",
                borderRadius: "0 4px 4px 0"
              }}>
                <div style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: "var(--terracotta)",
                  marginBottom: "6px"
                }}>Интенция дня</div>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "18px",
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.9)"
                }}>{lesson.intention}</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{
            backgroundColor: "var(--white)",
            borderBottom: "1px solid var(--sand)",
            display: "flex",
            overflowX: "auto"
          }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
                style={{ whiteSpace: "nowrap" }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ padding: "48px" }}>

            {/* VIDEO TAB */}
            {activeTab === "video" && (
              <div>
                <div className="section-label" style={{ marginBottom: "24px" }}>Видео-урок</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "var(--brown)", marginBottom: "24px" }}>
                  {lesson.videoTitle}
                </h2>
                <div className="video-wrapper" style={{ marginBottom: "32px" }}>
                  <iframe
                    src={lesson.videoUrl}
                    title={lesson.videoTitle}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div style={{
                  background: "var(--cream)",
                  border: "1px solid var(--sand)",
                  borderRadius: "4px",
                  padding: "28px 32px"
                }}>
                  <div className="section-label" style={{ marginBottom: "12px" }}>О практике</div>
                  <p style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "16px",
                    color: "var(--brown-medium)",
                    lineHeight: 1.8
                  }}>{lesson.description}</p>
                </div>

                <div style={{ marginTop: "24px" }}>
                  <div style={{
                    background: "#FDF8F2",
                    border: "1px solid var(--terracotta)",
                    borderRadius: "4px",
                    padding: "24px 28px"
                  }}>
                    <div className="section-label" style={{ marginBottom: "8px", color: "var(--terracotta)" }}>Мантра дня</div>
                    <div style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "22px",
                      fontStyle: "italic",
                      color: "var(--brown)",
                      lineHeight: 1.5
                    }}>{lesson.mantra}</div>
                  </div>
                </div>

                <div style={{ marginTop: "32px", textAlign: "center" }}>
                  <button
                    onClick={() => setActiveTab("theory")}
                    className="btn-primary"
                  >
                    Перейти к теории →
                  </button>
                </div>
              </div>
            )}

            {/* THEORY TAB */}
            {activeTab === "theory" && (
              <div>
                <div className="section-label" style={{ marginBottom: "24px" }}>Философия и теория</div>
                <div
                  className="lesson-content"
                  dangerouslySetInnerHTML={{ __html: lesson.content }}
                />
                <div style={{ marginTop: "40px", textAlign: "center" }}>
                  <button onClick={() => setActiveTab("breathwork")} className="btn-primary">
                    Пранаяма →
                  </button>
                </div>
              </div>
            )}

            {/* BREATHWORK TAB */}
            {activeTab === "breathwork" && (
              <div>
                <div className="section-label" style={{ marginBottom: "24px" }}>Пранаяма</div>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "32px",
                  color: "var(--brown)",
                  marginBottom: "8px"
                }}>{lesson.breathwork.name}</h2>
                <div style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--terracotta)",
                  marginBottom: "24px"
                }}>Продолжительность: {lesson.breathwork.duration}</div>

                <p style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "17px",
                  color: "var(--brown-medium)",
                  lineHeight: 1.8,
                  marginBottom: "40px"
                }}>{lesson.breathwork.description}</p>

                <div style={{
                  background: "var(--cream)",
                  border: "1px solid var(--sand)",
                  borderRadius: "4px",
                  padding: "36px"
                }}>
                  <div className="section-label" style={{ marginBottom: "24px" }}>Пошаговое руководство</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {lesson.breathwork.steps.map((step, idx) => (
                      <div key={idx} style={{
                        display: "flex",
                        gap: "20px",
                        alignItems: "flex-start"
                      }}>
                        <div style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "var(--terracotta)",
                          color: "white",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          fontSize: "14px",
                          flexShrink: 0,
                          marginTop: "2px"
                        }}>{idx + 1}</div>
                        <p style={{
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "16px",
                          color: "var(--brown-medium)",
                          lineHeight: 1.7
                        }}>{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: "32px", textAlign: "center" }}>
                  <button onClick={() => setActiveTab("asanas")} className="btn-primary">
                    Асаны →
                  </button>
                </div>
              </div>
            )}

            {/* ASANAS TAB */}
            {activeTab === "asanas" && (
              <div>
                <div className="section-label" style={{ marginBottom: "24px" }}>Последовательность асан</div>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "32px",
                  color: "var(--brown)",
                  marginBottom: "8px"
                }}>{lesson.asanas.length} поз для сегодняшней практики</h2>
                <p style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "15px",
                  color: "var(--brown-light)",
                  marginBottom: "40px"
                }}>Выполняйте каждую позу в соответствии с видео-уроком</p>

                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                  {lesson.asanas.map((asana, idx) => (
                    <div key={asana.sanskrit} style={{
                      display: "grid",
                      gridTemplateColumns: "60px 1fr auto",
                      gap: "24px",
                      alignItems: "center",
                      padding: "24px 0",
                      borderBottom: idx < lesson.asanas.length - 1 ? "1px solid var(--sand)" : "none"
                    }}>
                      <div style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "4px",
                        background: "linear-gradient(135deg, var(--terracotta) 0%, var(--brown-medium) 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "18px",
                        color: "white",
                        fontWeight: 600,
                        flexShrink: 0
                      }}>{idx + 1}</div>

                      <div>
                        <div style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "18px",
                          color: "var(--brown)",
                          marginBottom: "2px"
                        }}>{asana.name}</div>
                        <div style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "15px",
                          fontStyle: "italic",
                          color: "var(--terracotta)",
                          marginBottom: "6px"
                        }}>{asana.sanskrit}</div>
                        <p style={{
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "14px",
                          color: "var(--brown-medium)",
                          lineHeight: 1.6
                        }}>{asana.benefit}</p>
                      </div>

                      <div style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "12px",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        color: "var(--brown-light)",
                        textAlign: "right",
                        flexShrink: 0,
                        whiteSpace: "nowrap"
                      }}>{asana.duration}</div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "40px", textAlign: "center" }}>
                  <button onClick={() => setActiveTab("quiz")} className="btn-primary">
                    Пройти квиз →
                  </button>
                </div>
              </div>
            )}

            {/* QUIZ TAB */}
            {activeTab === "quiz" && (
              <div>
                <div className="section-label" style={{ marginBottom: "24px" }}>Проверь знания</div>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "32px",
                  color: "var(--brown)",
                  marginBottom: "8px"
                }}>Квиз: День {lesson.day}</h2>

                {totalAnswered === lesson.quiz.length && (
                  <div style={{
                    background: correctAnswers >= lesson.quiz.length * 0.75 ? "#F0F7F2" : "#FDF8F2",
                    border: `1px solid ${correctAnswers >= lesson.quiz.length * 0.75 ? "var(--sage)" : "var(--terracotta)"}`,
                    borderRadius: "4px",
                    padding: "20px 24px",
                    marginBottom: "32px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px"
                  }}>
                    <div style={{ fontSize: "32px" }}>
                      {correctAnswers === lesson.quiz.length ? "🏆" : correctAnswers >= lesson.quiz.length * 0.75 ? "🌟" : "💪"}
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "18px",
                        color: "var(--brown)",
                        marginBottom: "4px"
                      }}>
                        {correctAnswers}/{lesson.quiz.length} правильных ответов
                      </div>
                      <div style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "14px",
                        color: "var(--brown-medium)"
                      }}>
                        {correctAnswers === lesson.quiz.length
                          ? "Превосходно! Вы отлично усвоили материал."
                          : correctAnswers >= lesson.quiz.length * 0.75
                          ? "Хорошая работа! Продолжайте практику."
                          : "Перечитайте теоретический раздел и попробуйте снова."}
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                  {lesson.quiz.map((q, qIdx) => (
                    <div key={q.id}>
                      <div style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "11px",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        color: "var(--terracotta)",
                        marginBottom: "8px"
                      }}>Вопрос {qIdx + 1}</div>
                      <div style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "20px",
                        color: "var(--brown)",
                        marginBottom: "20px",
                        lineHeight: 1.4
                      }}>{q.question}</div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        {q.options.map((option, optIdx) => {
                          const isSelected = quizAnswers[q.id] === optIdx;
                          const isSubmitted = quizSubmitted[q.id];
                          const isCorrect = optIdx === q.correctIndex;

                          let className = "quiz-option";
                          if (isSubmitted) {
                            if (isCorrect) className += " correct";
                            else if (isSelected && !isCorrect) className += " incorrect";
                          } else if (isSelected) {
                            className += " selected";
                          }

                          return (
                            <button
                              key={optIdx}
                              className={className}
                              onClick={() => answerQuiz(q.id, optIdx)}
                              disabled={isSubmitted}
                            >
                              <span style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "12px"
                              }}>
                                <span style={{
                                  width: "24px",
                                  height: "24px",
                                  borderRadius: "50%",
                                  border: "1.5px solid currentColor",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "12px",
                                  flexShrink: 0,
                                  opacity: 0.7
                                }}>
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                {option}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted[q.id] && (
                        <div style={{
                          marginTop: "16px",
                          padding: "16px 20px",
                          background: "var(--cream)",
                          border: "1px solid var(--sand)",
                          borderRadius: "4px"
                        }}>
                          <div style={{
                            fontFamily: "'Lato', sans-serif",
                            fontSize: "11px",
                            letterSpacing: "2px",
                            textTransform: "uppercase",
                            color: "var(--terracotta)",
                            marginBottom: "6px"
                          }}>Пояснение</div>
                          <p style={{
                            fontFamily: "'Lato', sans-serif",
                            fontSize: "14px",
                            color: "var(--brown-medium)",
                            lineHeight: 1.7
                          }}>{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {totalAnswered === lesson.quiz.length && (
                  <div style={{ marginTop: "40px", textAlign: "center" }}>
                    <button onClick={() => setActiveTab("tasks")} className="btn-primary">
                      Перейти к заданиям →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* TASKS TAB */}
            {activeTab === "tasks" && (
              <div>
                <div className="section-label" style={{ marginBottom: "24px" }}>Ежедневные практики</div>
                <h2 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "32px",
                  color: "var(--brown)",
                  marginBottom: "8px"
                }}>Задания на сегодня</h2>

                {lesson.tasks.length > 0 && (
                  <div style={{ marginBottom: "32px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "13px",
                        color: "var(--brown-medium)"
                      }}>Выполнено {completedTasks.length} из {lesson.tasks.length}</span>
                      <span style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "13px",
                        color: "var(--terracotta)",
                        fontWeight: 700
                      }}>{taskProgress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${taskProgress}%` }} />
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
                  {lesson.tasks.map(task => {
                    const isDone = completedTasks.includes(task.id);
                    return (
                      <div
                        key={task.id}
                        className="task-item"
                        onClick={() => toggleTask(task.id)}
                        style={{
                          background: isDone ? "#F0F7F2" : "var(--white)",
                          border: `1px solid ${isDone ? "var(--sage)" : "var(--sand)"}`,
                          borderRadius: "4px",
                          cursor: "pointer"
                        }}
                      >
                        <div
                          className={`task-checkbox ${isDone ? "checked" : ""}`}
                          style={{ marginTop: "2px" }}
                        >
                          {isDone && (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                              <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "17px",
                            color: isDone ? "var(--sage-dark)" : "var(--brown)",
                            textDecoration: isDone ? "line-through" : "none",
                            marginBottom: "4px"
                          }}>{task.title}</div>
                          <p style={{
                            fontFamily: "'Lato', sans-serif",
                            fontSize: "14px",
                            color: "var(--brown-medium)",
                            lineHeight: 1.6
                          }}>{task.description}</p>
                          {task.duration && (
                            <div style={{
                              fontFamily: "'Lato', sans-serif",
                              fontSize: "11px",
                              letterSpacing: "1.5px",
                              textTransform: "uppercase",
                              color: "var(--terracotta)",
                              marginTop: "8px"
                            }}>⏱ {task.duration}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Closing text */}
                <div style={{
                  background: "linear-gradient(135deg, #3D2B1F 0%, #5C4A35 100%)",
                  borderRadius: "4px",
                  padding: "36px",
                  textAlign: "center",
                  marginBottom: "32px"
                }}>
                  <div style={{ fontSize: "36px", marginBottom: "16px" }}>🙏</div>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "20px",
                    fontStyle: "italic",
                    color: "rgba(255,255,255,0.9)",
                    lineHeight: 1.7
                  }}>{lesson.closing}</p>
                </div>

                {/* Complete day button */}
                {!dayCompleted ? (
                  <div style={{ textAlign: "center" }}>
                    <button onClick={completeDayHandler} className="btn-primary" style={{ padding: "16px 48px" }}>
                      Отметить день завершённым ✓
                    </button>
                  </div>
                ) : (
                  <div style={{
                    textAlign: "center",
                    padding: "24px",
                    background: "#F0F7F2",
                    border: "1px solid var(--sage)",
                    borderRadius: "4px"
                  }}>
                    <div style={{ fontSize: "32px", marginBottom: "8px" }}>✨</div>
                    <div style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "20px",
                      color: "var(--sage-dark)",
                      marginBottom: "4px"
                    }}>День {dayNum} завершён!</div>
                    {nextDay && (
                      <Link href={`/course/${nextDay.day}`} className="btn-primary" style={{
                        marginTop: "16px",
                        display: "inline-block",
                        backgroundColor: "var(--sage)",
                        borderColor: "var(--sage)"
                      }}>
                        День {nextDay.day}: {nextDay.title} →
                      </Link>
                    )}
                    {!nextDay && (
                      <div>
                        <div style={{
                          fontFamily: "'Lato', sans-serif",
                          fontSize: "14px",
                          color: "var(--brown-medium)",
                          marginBottom: "16px"
                        }}>Вы прошли весь курс! Намасте 🙏</div>
                        <Link href="/course" className="btn-outline">
                          Вернуться к курсу
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ padding: "32px 24px", position: "sticky", top: "60px", alignSelf: "start", maxHeight: "calc(100vh - 60px)", overflowY: "auto" }}>
          {/* Progress widget */}
          <div style={{
            background: "var(--white)",
            border: "1px solid var(--sand)",
            borderRadius: "4px",
            padding: "24px",
            marginBottom: "20px"
          }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>Ваш прогресс</div>

            <div style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "12px", color: "var(--brown-medium)" }}>Задания</span>
                <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "12px", color: "var(--terracotta)", fontWeight: 700 }}>
                  {completedTasks.length}/{lesson.tasks.length}
                </span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${taskProgress}%` }} /></div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "12px", color: "var(--brown-medium)" }}>Квиз</span>
                <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "12px", color: "var(--terracotta)", fontWeight: 700 }}>
                  {totalAnswered}/{lesson.quiz.length}
                </span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.round((totalAnswered / lesson.quiz.length) * 100)}%` }} /></div>
            </div>

            {dayCompleted && (
              <div style={{
                padding: "10px 16px",
                background: "#F0F7F2",
                border: "1px solid var(--sage)",
                borderRadius: "4px",
                fontFamily: "'Lato', sans-serif",
                fontSize: "12px",
                color: "var(--sage-dark)",
                textAlign: "center",
                letterSpacing: "1px"
              }}>✓ ДЕНЬ ЗАВЕРШЁН</div>
            )}
          </div>

          {/* Sections navigation */}
          <div style={{
            background: "var(--white)",
            border: "1px solid var(--sand)",
            borderRadius: "4px",
            padding: "24px",
            marginBottom: "20px"
          }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>Разделы урока</div>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "10px 12px",
                  marginBottom: "4px",
                  background: activeTab === tab.id ? "#FDF8F2" : "transparent",
                  border: activeTab === tab.id ? "1px solid var(--terracotta)" : "1px solid transparent",
                  borderRadius: "4px",
                  cursor: "pointer",
                  textAlign: "left"
                }}
              >
                <span style={{ fontSize: "16px" }}>{tab.icon}</span>
                <span style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "13px",
                  color: activeTab === tab.id ? "var(--terracotta)" : "var(--brown-medium)",
                  fontWeight: activeTab === tab.id ? 700 : 400
                }}>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Day navigation */}
          <div style={{
            background: "var(--white)",
            border: "1px solid var(--sand)",
            borderRadius: "4px",
            padding: "24px"
          }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>Навигация</div>
            {prevDay && (
              <Link href={`/course/${prevDay.day}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "12px",
                  border: "1px solid var(--sand)",
                  borderRadius: "4px",
                  marginBottom: "8px",
                  transition: "all 0.2s"
                }}>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--brown-light)", marginBottom: "4px" }}>← Предыдущий</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "var(--brown)" }}>
                    {prevDay.icon} День {prevDay.day}: {prevDay.title}
                  </div>
                </div>
              </Link>
            )}
            {nextDay && (
              <Link href={`/course/${nextDay.day}`} style={{ textDecoration: "none" }}>
                <div style={{
                  padding: "12px",
                  border: "1px solid var(--sand)",
                  borderRadius: "4px",
                  transition: "all 0.2s"
                }}>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--brown-light)", marginBottom: "4px" }}>Следующий →</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", color: "var(--brown)" }}>
                    {nextDay.icon} День {nextDay.day}: {nextDay.title}
                  </div>
                </div>
              </Link>
            )}

            <Link href="/course" style={{ textDecoration: "none" }}>
              <div style={{
                marginTop: "12px",
                padding: "10px",
                textAlign: "center",
                fontFamily: "'Lato', sans-serif",
                fontSize: "11px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--brown-light)"
              }}>Все уроки →</div>
            </Link>
          </div>

          {/* Asana quick list */}
          <div style={{
            background: "var(--cream)",
            border: "1px solid var(--sand)",
            borderRadius: "4px",
            padding: "24px",
            marginTop: "20px"
          }}>
            <div className="section-label" style={{ marginBottom: "12px" }}>Асаны сегодня</div>
            {lesson.asanas.map((asana, idx) => (
              <div key={asana.sanskrit} style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                padding: "6px 0",
                borderBottom: idx < lesson.asanas.length - 1 ? "1px solid var(--sand)" : "none"
              }}>
                <span style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "11px",
                  color: "var(--terracotta)",
                  fontWeight: 700,
                  minWidth: "20px"
                }}>{idx + 1}.</span>
                <div>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: "13px", color: "var(--brown)" }}>{asana.name}</div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "12px", color: "var(--terracotta)" }}>{asana.sanskrit}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
