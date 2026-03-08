"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { courseData, courseInfo } from "@/lib/courseData";

export default function CoursePage() {
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("completedDays");
    if (saved) setCompletedDays(JSON.parse(saved));
  }, []);

  const progress = Math.round((completedDays.length / courseInfo.totalDays) * 100);

  return (
    <div style={{ backgroundColor: "var(--ivory)", minHeight: "100vh" }}>
      {/* Top nav */}
      <nav style={{
        backgroundColor: "var(--white)",
        borderBottom: "1px solid var(--sand)",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 40
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", height: "64px", gap: "24px" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "16px",
              color: "var(--brown)",
              fontWeight: 500
            }}>SHANTI ISLAND</div>
          </Link>
          <span style={{ color: "var(--sand)" }}>/</span>
          <span style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "12px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: "var(--brown-light)"
          }}>200 YTT</span>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "13px",
              color: "var(--brown-medium)"
            }}>Прогресс: {completedDays.length}/{courseInfo.totalDays} дней</span>
            <div style={{ width: "120px" }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, var(--brown) 0%, #5C4A35 100%)",
        padding: "72px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", fontSize: "280px", opacity: 0.04,
          fontFamily: "serif", color: "white", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)", pointerEvents: "none"
        }}>ॐ</div>

        <div style={{ position: "relative" }}>
          <div style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "11px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            marginBottom: "16px"
          }}>Shanti Island · School of Yoga</div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(36px, 5vw, 56px)",
            color: "white",
            fontWeight: 400,
            marginBottom: "16px"
          }}>{courseInfo.title} · {courseInfo.subtitle}</h1>
          <p style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "17px",
            color: "rgba(255,255,255,0.7)",
            maxWidth: "560px",
            margin: "0 auto 40px",
            lineHeight: 1.7
          }}>{courseInfo.description}</p>

          <div style={{ display: "flex", gap: "32px", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { label: "Дней", value: courseInfo.totalDays },
              { label: "Практики", value: courseInfo.totalDuration },
              { label: "Уровень", value: courseInfo.level }
            ].map(item => (
              <div key={item.label} style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "4px",
                padding: "16px 32px"
              }}>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "24px",
                  color: "var(--terracotta)",
                  fontWeight: 500
                }}>{item.value}</div>
                <div style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.6)",
                  marginTop: "4px"
                }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      {completedDays.length > 0 && (
        <div style={{
          backgroundColor: "var(--white)",
          borderBottom: "1px solid var(--sand)",
          padding: "20px 24px"
        }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "13px",
                color: "var(--brown-medium)",
                fontWeight: 700,
                letterSpacing: "1px"
              }}>ПРОГРЕСС КУРСА</span>
              <span style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "13px",
                color: "var(--terracotta)",
                fontWeight: 700
              }}>{progress}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* Course days */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 24px" }}>
        <div style={{ marginBottom: "40px" }}>
          <div className="section-label" style={{ marginBottom: "12px" }}>Программа обучения</div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "36px",
            color: "var(--brown)",
            fontWeight: 400
          }}>Ваш путь</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {courseData.map((day, idx) => {
            const isCompleted = completedDays.includes(day.day);
            const isLocked = idx > 0 && !completedDays.includes(idx) && idx >= completedDays.length;
            const isFirst = idx === 0;
            const isAvailable = isFirst || completedDays.includes(day.day - 1) || completedDays.includes(day.day);

            return (
              <div key={day.day} style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr auto",
                gap: "24px",
                alignItems: "center",
                background: "var(--white)",
                border: isCompleted ? "1px solid var(--sage)" : "1px solid var(--sand)",
                borderRadius: "4px",
                padding: "28px 32px",
                opacity: !isAvailable ? 0.6 : 1,
                transition: "all 0.3s"
              }}>
                {/* Day number */}
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: isCompleted
                    ? "var(--sage)"
                    : "linear-gradient(135deg, var(--terracotta) 0%, var(--brown-medium) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0
                }}>
                  {isCompleted ? (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : (
                    <span style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "22px",
                      color: "white",
                      fontWeight: 500
                    }}>{day.day}</span>
                  )}
                </div>

                {/* Content */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "6px" }}>
                    <h3 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "22px",
                      color: "var(--brown)"
                    }}>{day.icon} {day.title}</h3>
                    {isCompleted && (
                      <span style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "10px",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        color: "var(--sage-dark)",
                        background: "#F0F7F2",
                        border: "1px solid var(--sage)",
                        padding: "3px 10px",
                        borderRadius: "20px"
                      }}>Завершён</span>
                    )}
                  </div>
                  <div style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "12px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "var(--terracotta)",
                    marginBottom: "8px"
                  }}>{day.theme}</div>
                  <p style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "15px",
                    color: "var(--brown-medium)",
                    lineHeight: 1.6,
                    marginBottom: "12px"
                  }}>{day.description.slice(0, 120)}...</p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {[
                      day.duration,
                      `${day.asanas.length} асан`,
                      `${day.quiz.length} вопроса`,
                      `${day.tasks.length} задания`
                    ].map(tag => (
                      <span key={tag} style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "11px",
                        padding: "4px 10px",
                        background: "var(--ivory)",
                        border: "1px solid var(--sand)",
                        borderRadius: "20px",
                        color: "var(--brown-medium)"
                      }}>{tag}</span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div style={{ flexShrink: 0 }}>
                  {isAvailable ? (
                    <Link href={`/course/${day.day}`} className="btn-primary" style={{
                      whiteSpace: "nowrap",
                      backgroundColor: isCompleted ? "var(--sage)" : "var(--terracotta)",
                      borderColor: isCompleted ? "var(--sage)" : "var(--terracotta)"
                    }}>
                      {isCompleted ? "Повторить" : "Начать урок"}
                    </Link>
                  ) : (
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "12px",
                      color: "var(--brown-light)",
                      letterSpacing: "1px"
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Заблокировано
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Course features */}
        <div style={{
          marginTop: "60px",
          padding: "40px",
          background: "var(--cream)",
          borderRadius: "4px",
          border: "1px solid var(--sand)"
        }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "24px",
            color: "var(--brown)",
            marginBottom: "24px"
          }}>Что включает курс</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {courseInfo.features.map(feature => (
              <div key={feature} style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontFamily: "'Lato', sans-serif",
                fontSize: "14px",
                color: "var(--brown-medium)"
              }}>
                <div style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "var(--terracotta)",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
