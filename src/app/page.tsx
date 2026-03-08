import Link from "next/link";
import { courseData, courseInfo } from "@/lib/courseData";

export default function Home() {
  return (
    <div style={{ backgroundColor: "var(--ivory)" }}>
      {/* Navigation */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "rgba(250, 250, 245, 0.95)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--sand)"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "72px" }}>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "var(--brown)",
                  letterSpacing: "1px"
                }}>SHANTI ISLAND</div>
                <div style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "9px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: "var(--terracotta)",
                  marginTop: "2px"
                }}>SCHOOL OF YOGA</div>
              </div>
            </Link>

            <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
              <a href="#program" className="nav-link">Программа</a>
              <a href="#about" className="nav-link">О курсе</a>
              <a href="#curriculum" className="nav-link">Содержание</a>
              <Link href="/course" className="btn-primary" style={{ padding: "10px 24px", fontSize: "11px" }}>
                Начать
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #FAFAF5 0%, #F5ECD7 50%, #EDD9B8 100%)"
      }}>
        {/* Decorative elements */}
        <div style={{
          position: "absolute",
          top: "10%",
          right: "8%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196, 149, 106, 0.15) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute",
          bottom: "15%",
          left: "5%",
          width: "280px",
          height: "280px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(123, 158, 135, 0.12) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        {/* Sanskrit pattern */}
        <div style={{
          position: "absolute",
          top: "20%",
          right: "5%",
          fontSize: "200px",
          opacity: 0.04,
          fontFamily: "serif",
          color: "var(--brown)",
          userSelect: "none",
          lineHeight: 1
        }}>ॐ</div>

        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "120px 24px 80px", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            <div>
              <div className="section-label" style={{ marginBottom: "24px" }}>
                Shanti Island · 200 YTT
              </div>

              <h1 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(48px, 5vw, 72px)",
                fontWeight: 400,
                lineHeight: 1.1,
                color: "var(--brown)",
                marginBottom: "32px"
              }}>
                Путешествие<br />
                <em style={{ color: "var(--terracotta)" }}>к себе</em>
              </h1>

              <p style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "18px",
                lineHeight: 1.8,
                color: "var(--brown-medium)",
                marginBottom: "16px",
                maxWidth: "480px"
              }}>
                5-дневная обучающая программа по йоге от Shanti Island.
                Пранаяма, асаны, медитация, философия — всё в одном интенсиве.
              </p>

              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontStyle: "italic",
                color: "var(--terracotta)",
                marginBottom: "48px"
              }}>
                «Йога — это путешествие к себе, через себя, для себя.»
              </p>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link href="/course" className="btn-primary">
                  Начать обучение
                </Link>
                <a href="#curriculum" className="btn-outline">
                  Смотреть программу
                </a>
              </div>

              <div style={{ display: "flex", gap: "40px", marginTop: "56px" }}>
                {[
                  { value: "5", label: "дней" },
                  { value: "7.5+", label: "часов практики" },
                  { value: "20+", label: "техник" }
                ].map(stat => (
                  <div key={stat.label}>
                    <div style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "36px",
                      color: "var(--terracotta)",
                      fontWeight: 500
                    }}>{stat.value}</div>
                    <div style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "12px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "var(--brown-light)"
                    }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual panel */}
            <div style={{ position: "relative" }}>
              <div style={{
                background: "linear-gradient(145deg, #C4956A 0%, #8B7355 50%, #5C4A35 100%)",
                borderRadius: "4px",
                padding: "60px 48px",
                position: "relative",
                overflow: "hidden"
              }}>
                <div style={{
                  position: "absolute",
                  top: "-20px",
                  right: "-20px",
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)"
                }} />
                <div style={{
                  position: "absolute",
                  bottom: "-30px",
                  left: "-30px",
                  width: "160px",
                  height: "160px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)"
                }} />

                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{
                    fontSize: "80px",
                    textAlign: "center",
                    marginBottom: "32px",
                    opacity: 0.9
                  }}>🪷</div>

                  <div style={{ color: "rgba(255,255,255,0.9)", marginBottom: "32px" }}>
                    {courseData.map(day => (
                      <div key={day.day} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        padding: "12px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.15)"
                      }}>
                        <div style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background: "rgba(255,255,255,0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "'Lato', sans-serif",
                          fontWeight: 700,
                          fontSize: "13px",
                          flexShrink: 0
                        }}>{day.day}</div>
                        <div>
                          <div style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "15px",
                            fontWeight: 500
                          }}>{day.title}</div>
                          <div style={{
                            fontFamily: "'Lato', sans-serif",
                            fontSize: "11px",
                            opacity: 0.7,
                            letterSpacing: "1px"
                          }}>{day.theme}</div>
                        </div>
                        <div style={{ marginLeft: "auto", fontSize: "18px" }}>{day.icon}</div>
                      </div>
                    ))}
                  </div>

                  <Link href="/course" style={{
                    display: "block",
                    textAlign: "center",
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.4)",
                    color: "white",
                    padding: "14px",
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontSize: "11px",
                    textDecoration: "none",
                    borderRadius: "2px",
                    transition: "all 0.3s"
                  }}>
                    Открыть программу
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="about" style={{
        padding: "100px 24px",
        backgroundColor: "var(--white)"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>О курсе</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 400,
              color: "var(--brown)",
              marginBottom: "24px"
            }}>Всё необходимое для глубокой практики</h2>
            <p style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "17px",
              color: "var(--brown-medium)",
              maxWidth: "560px",
              margin: "0 auto",
              lineHeight: 1.8
            }}>
              Этот курс создан для тех, кто хочет не просто выполнять позы,
              а понять йогу изнутри — её философию, науку и трансформирующую силу.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "32px"
          }}>
            {[
              {
                icon: "🎥",
                title: "Видео-уроки",
                description: "Каждый день — детальный видеогайд с профессиональным инструктором. Выполняйте в своём темпе."
              },
              {
                icon: "📖",
                title: "Теория и философия",
                description: "Глубокие тексты о йогической философии, чакрах, пранаяме и медитации."
              },
              {
                icon: "🌬️",
                title: "Пранаяма",
                description: "5 техник дыхания: от нади шодхана до капалабхати. Наука управления жизненной энергией."
              },
              {
                icon: "✅",
                title: "Квизы",
                description: "Проверяйте понимание с помощью тематических вопросов. Мгновенная обратная связь."
              },
              {
                icon: "📋",
                title: "Ежедневные задания",
                description: "Практические задачи на каждый день: медитации, ритуалы, упражнения вне коврика."
              },
              {
                icon: "📊",
                title: "Отслеживание прогресса",
                description: "Видите свой прогресс по урокам, выполненным заданиям и квизам."
              }
            ].map(feature => (
              <div key={feature.title} style={{
                padding: "40px 32px",
                border: "1px solid var(--sand)",
                borderRadius: "4px",
                backgroundColor: "var(--ivory)",
                transition: "all 0.3s"
              }}>
                <div style={{ fontSize: "36px", marginBottom: "20px" }}>{feature.icon}</div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "20px",
                  color: "var(--brown)",
                  marginBottom: "12px"
                }}>{feature.title}</h3>
                <p style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "15px",
                  color: "var(--brown-medium)",
                  lineHeight: 1.7
                }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program overview */}
      <section id="program" style={{
        padding: "100px 24px",
        backgroundColor: "var(--cream)"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>Программа</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 400,
              color: "var(--brown)"
            }}>Пять дней трансформации</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "20px" }}>
            {courseData.map(day => (
              <Link
                key={day.day}
                href={`/course/${day.day}`}
                style={{ textDecoration: "none" }}
              >
                <div style={{
                  background: "white",
                  border: "1px solid var(--sand)",
                  borderRadius: "4px",
                  overflow: "hidden",
                  transition: "all 0.3s",
                  height: "100%",
                  cursor: "pointer"
                }}>
                  <div style={{
                    background: "linear-gradient(135deg, var(--terracotta) 0%, var(--brown-medium) 100%)",
                    padding: "32px 24px",
                    textAlign: "center",
                    color: "white"
                  }}>
                    <div style={{ fontSize: "40px", marginBottom: "12px" }}>{day.icon}</div>
                    <div style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "10px",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      opacity: 0.8,
                      marginBottom: "6px"
                    }}>День {day.day}</div>
                    <div style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "22px",
                      fontWeight: 500
                    }}>{day.title}</div>
                  </div>
                  <div style={{ padding: "24px" }}>
                    <div style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "12px",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "var(--terracotta)",
                      marginBottom: "8px"
                    }}>{day.theme}</div>
                    <p style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "14px",
                      color: "var(--brown-medium)",
                      lineHeight: 1.6
                    }}>{day.subtitle}</p>
                    <div style={{
                      display: "flex",
                      gap: "8px",
                      marginTop: "16px",
                      flexWrap: "wrap"
                    }}>
                      <span style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "11px",
                        padding: "4px 10px",
                        background: "var(--cream)",
                        borderRadius: "20px",
                        color: "var(--brown-medium)"
                      }}>{day.duration}</span>
                      <span style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "11px",
                        padding: "4px 10px",
                        background: "var(--cream)",
                        borderRadius: "20px",
                        color: "var(--brown-medium)"
                      }}>{day.asanas.length} асан</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "56px" }}>
            <Link href="/course" className="btn-primary">
              Перейти к обучению
            </Link>
          </div>
        </div>
      </section>

      {/* Curriculum detail */}
      <section id="curriculum" style={{
        padding: "100px 24px",
        backgroundColor: "var(--white)"
      }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "72px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>Содержание</div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 400,
              color: "var(--brown)"
            }}>Что вас ждёт</h2>
          </div>

          {courseData.map((day, idx) => (
            <div key={day.day} style={{
              display: "grid",
              gridTemplateColumns: "80px 1fr",
              gap: "32px",
              marginBottom: "40px",
              paddingBottom: "40px",
              borderBottom: idx < courseData.length - 1 ? "1px solid var(--sand)" : "none"
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "var(--cream)",
                  border: "2px solid var(--terracotta)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "20px",
                  color: "var(--terracotta)",
                  fontWeight: 600
                }}>{day.day}</div>
                <div style={{
                  width: "2px",
                  height: idx < courseData.length - 1 ? "60px" : "0",
                  background: "var(--sand)",
                  margin: "12px auto 0"
                }} />
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "24px",
                    color: "var(--brown)"
                  }}>{day.icon} {day.title} — {day.subtitle}</h3>
                </div>
                <div style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--terracotta)",
                  marginBottom: "12px"
                }}>{day.theme}</div>
                <p style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "15px",
                  color: "var(--brown-medium)",
                  lineHeight: 1.7,
                  marginBottom: "16px"
                }}>{day.description}</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {[
                    `${day.duration}`,
                    `${day.asanas.length} асан`,
                    `${day.quiz.length} вопроса`,
                    `${day.tasks.length} задания`,
                    day.breathwork.name.split(" ")[0]
                  ].map(tag => (
                    <span key={tag} style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "11px",
                      padding: "5px 12px",
                      background: "var(--ivory)",
                      border: "1px solid var(--sand)",
                      borderRadius: "20px",
                      color: "var(--brown-medium)",
                      letterSpacing: "0.5px"
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / Philosophy */}
      <section style={{
        padding: "100px 24px",
        background: "linear-gradient(135deg, var(--brown) 0%, #5C4A35 100%)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "400px",
          opacity: 0.03,
          fontFamily: "serif",
          color: "white",
          pointerEvents: "none",
          userSelect: "none"
        }}>ॐ</div>

        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.95)",
            lineHeight: 1.5,
            marginBottom: "32px"
          }}>
            «Йога — это не то, что ты делаешь. Это то, что ты есть.»
          </div>
          <div style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "12px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            marginBottom: "48px"
          }}>— Shanti Island School of Yoga</div>

          <Link href="/course" className="btn-primary" style={{
            backgroundColor: "var(--terracotta)",
            fontSize: "12px",
            padding: "16px 48px"
          }}>
            Начать путешествие
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: "#1A140E",
        padding: "60px 24px",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "24px",
            color: "rgba(255,255,255,0.9)",
            marginBottom: "8px"
          }}>SHANTI ISLAND</div>
          <div style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "10px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            marginBottom: "32px"
          }}>SCHOOL OF YOGA · BALI</div>

          <div style={{
            display: "flex",
            gap: "32px",
            justifyContent: "center",
            marginBottom: "32px"
          }}>
            {["shantiisland.com", "Instagram", "Facebook", "YouTube"].map(link => (
              <a key={link} href="#" style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "12px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                textDecoration: "none",
                transition: "color 0.2s"
              }}>{link}</a>
            ))}
          </div>

          <div style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "13px",
            color: "rgba(255,255,255,0.3)"
          }}>
            © 2024 Shanti Island School of Yoga. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}
