document.addEventListener('DOMContentLoaded', () => {
  // === NAV SCROLL ===
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // === MOBILE NAV TOGGLE ===
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );

  // === ACTIVE NAV LINK ===
  const sections = document.querySelectorAll('.section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });

  // === PARTICLES ===
  const container = document.querySelector('.hero-particles');
  if (container) {
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (6 + Math.random() * 6) + 's';
      p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
      container.appendChild(p);
    }
  }

  // === SCROLL ANIMATIONS ===
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.fade-in, .timeline-item').forEach(el => observer.observe(el));

  // === TABS ===
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.tabs');
      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      group.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      group.querySelector('#' + btn.dataset.tab).classList.add('active');
    });
  });

  // === ACCORDION ===
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion-content');
      const icon = item.querySelector('.accordion-icon');
      
      if (item.classList.contains('active')) {
        item.classList.remove('active');
        content.style.display = 'none';
        icon.textContent = '+';
      } else {
        // Close others
        const parent = item.closest('.accordion');
        parent.querySelectorAll('.accordion-item').forEach(other => {
          other.classList.remove('active');
          other.querySelector('.accordion-content').style.display = 'none';
          other.querySelector('.accordion-icon').textContent = '+';
        });
        
        item.classList.add('active');
        content.style.display = 'block';
        icon.textContent = '−';
      }
    });
  });

  // === QUIZ GAME ===
  const quizData = [
    {
      q: "Wie nannte man den Sturm und Drang auch?",
      options: ["Geniezeit", "Vernunftepoche", "Romantik", "Klassik"],
      correct: 0
    },
    {
      q: "Wer schrieb das Drama 'Die Räuber'?",
      options: ["Johann W. von Goethe", "Friedrich Schiller", "Jakob M. R. Lenz", "Johann G. Herder"],
      correct: 1
    },
    {
      q: "Welches Motiv ist typisch für die Epoche?",
      options: ["Glaube an die unfehlbare Vernunft", "Strikte Einhaltung von Regeln", "Rebellion gegen Autoritäten", "Sehnsucht nach dem Mittelalter"],
      correct: 2
    },
    {
      q: "Was besagt das 'TAT-Prinzip' in der Interpretation?",
      options: ["Text, Autor, Thema", "These, Analyse, Transfer", "Tatsache, Aktion, Text", "Theorie, Argument, Text"],
      correct: 1
    },
    {
      q: "Wer vertritt in 'Die Räuber' ein kaltes, rational-materialistisches Weltbild?",
      options: ["Karl Moor", "Der alte Moor", "Spiegelberg", "Franz Moor"],
      correct: 3
    }
  ];
  
  let currentQuiz = 0;
  let quizScore = 0;
  
  const startQuizBtn = document.getElementById('start-quiz');
  if(startQuizBtn) {
    startQuizBtn.addEventListener('click', () => {
      document.getElementById('quiz-intro').style.display = 'none';
      document.getElementById('quiz-play').style.display = 'block';
      currentQuiz = 0;
      quizScore = 0;
      loadQuiz();
    });
  }

  function loadQuiz() {
    const q = quizData[currentQuiz];
    document.getElementById('quiz-question').textContent = q.q;
    const opts = document.getElementById('quiz-options');
    opts.innerHTML = '';
    
    document.getElementById('quiz-bar').style.width = ((currentQuiz / quizData.length) * 100) + '%';
    
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => checkQuiz(idx, btn));
      opts.appendChild(btn);
    });
  }
  
  function checkQuiz(idx, btn) {
    const opts = document.querySelectorAll('.quiz-opt-btn');
    opts.forEach(b => b.disabled = true);
    
    if (idx === quizData[currentQuiz].correct) {
      btn.classList.add('correct');
      quizScore++;
    } else {
      btn.classList.add('wrong');
      opts[quizData[currentQuiz].correct].classList.add('correct');
    }
    
    setTimeout(() => {
      currentQuiz++;
      if (currentQuiz < quizData.length) {
        loadQuiz();
      } else {
        showQuizResult();
      }
    }, 1500);
  }
  
  function showQuizResult() {
    document.getElementById('quiz-play').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    document.getElementById('quiz-score').textContent = `Du hast ${quizScore} von ${quizData.length} Punkten!`;
    
    const fb = document.getElementById('quiz-feedback');
    if(quizScore === quizData.length) fb.textContent = "Perfekt! Du bist ein wahres Originalgenie.";
    else if(quizScore >= 3) fb.textContent = "Gut gemacht! Du kennst dich schon ganz gut aus.";
    else fb.textContent = "Da ist noch Luft nach oben. Schau dir die Texte oben nochmal an!";
  }
  
  document.getElementById('restart-quiz')?.addEventListener('click', () => {
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-intro').style.display = 'block';
  });

  // === GUESSING GAME ===
  const guessData = [
    {
      name: "Karl Moor",
      hints: [
        "Ich bin der Erstgeborene und eigentlich der Erbe.",
        "Mein Vater hat mich verstoßen.",
        "Ich führe ein Leben außerhalb des Gesetzes, weil ich von der Gesellschaft enttäuscht bin."
      ]
    },
    {
      name: "Franz Moor",
      hints: [
        "Ich bin der Zweitgeborene und wurde von der Natur benachteiligt.",
        "Für mich zählt nur der Verstand und mein eigener Vorteil.",
        "Ich fälschte einen Brief, um meinen Bruder loszuwerden."
      ]
    },
    {
      name: "Amalia",
      hints: [
        "Ich bin hin- und hergerissen zwischen zwei Brüdern.",
        "Ich bleibe meiner wahren Liebe lange treu, auch als alle glauben, er sei tot.",
        "Am Ende bitte ich meine Liebe darum, mich zu töten."
      ]
    }
  ];
  
  let currentGuessObj = 0;
  let currentHintIdx = 0;
  let guessScore = 0;
  let currentFigureScore = 3;
  
  const startGuessBtn = document.getElementById('start-guess');
  if(startGuessBtn) {
    startGuessBtn.addEventListener('click', () => {
      document.getElementById('guess-intro').style.display = 'none';
      document.getElementById('guess-play').style.display = 'flex';
      document.getElementById('guess-play').style.flexDirection = 'column';
      currentGuessObj = 0;
      guessScore = 0;
      loadGuess();
    });
  }
  
  function loadGuess() {
    currentHintIdx = 0;
    currentFigureScore = 3;
    showHint();
    
    const opts = document.getElementById('guess-options');
    opts.innerHTML = '';
    const allNames = ["Karl Moor", "Franz Moor", "Amalia", "Maximilian Moor (Vater)", "Spiegelberg", "Schweizer"];
    
    allNames.forEach(n => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.style.textAlign = 'center';
      btn.textContent = n;
      btn.addEventListener('click', () => checkGuess(n, btn));
      opts.appendChild(btn);
    });
    
    document.getElementById('next-hint-btn').style.display = 'inline-block';
  }
  
  function showHint() {
    const item = guessData[currentGuessObj];
    document.getElementById('current-hint').textContent = '"' + item.hints[currentHintIdx] + '"';
  }
  
  document.getElementById('next-hint-btn')?.addEventListener('click', () => {
    const item = guessData[currentGuessObj];
    if (currentHintIdx < item.hints.length - 1) {
      currentHintIdx++;
      currentFigureScore--;
      showHint();
    }
    if (currentHintIdx === item.hints.length - 1) {
      document.getElementById('next-hint-btn').style.display = 'none';
    }
  });
  
  function checkGuess(name, btn) {
    const item = guessData[currentGuessObj];
    const opts = document.querySelectorAll('#guess-options .quiz-opt-btn');
    opts.forEach(b => b.disabled = true);
    
    if (name === item.name) {
      btn.classList.add('correct');
      guessScore += currentFigureScore;
    } else {
      btn.classList.add('wrong');
      opts.forEach(b => {
        if(b.textContent === item.name) b.classList.add('correct');
      });
    }
    
    setTimeout(() => {
      currentGuessObj++;
      if (currentGuessObj < guessData.length) {
        loadGuess();
      } else {
        showGuessResult();
      }
    }, 1500);
  }
  
  function showGuessResult() {
    document.getElementById('guess-play').style.display = 'none';
    document.getElementById('guess-result').style.display = 'block';
    document.getElementById('guess-score-text').textContent = `Du hast ${guessScore} von ${guessData.length * 3} möglichen Punkten erreicht!`;
  }
  
  document.getElementById('next-guess')?.addEventListener('click', () => {
    document.getElementById('guess-result').style.display = 'none';
    document.getElementById('guess-intro').style.display = 'block';
  });

  // === BIOGRAPHY MODALS ===
  const modalOverlay = document.getElementById('modal-overlay');
  const modalContent = document.getElementById('modal-content');
  const bioData = {
    goethe: {
      name: 'Johann Wolfgang von Goethe',
      dates: '1749–1832',
      content: `
        <p>Johann Wolfgang von Goethe wurde am 28. August 1749 in Frankfurt am Main geboren. Als Sohn einer wohlhabenden Familie genoss er eine umfassende Bildung und studierte Jura in Leipzig und Straßburg. In Straßburg lernte er Johann Gottfried Herder kennen – eine Begegnung, die sein literarisches Schaffen grundlegend prägen sollte.</p>
        <p>Herder machte Goethe mit den Ideen der Volkspoesie, mit Shakespeare und mit Ossian vertraut. Diese Impulse führten zu Goethes erstem großen Erfolg: <strong>„Götz von Berlichingen"</strong> (1773), einem Drama, das mit den Regeln des klassischen Theaters brach und einen kraftvollen Ritter der Reformationszeit zum Helden machte.</p>
        <p>Der Briefroman <strong>„Die Leiden des jungen Werthers"</strong> (1774) machte Goethe europaweit berühmt. Die Geschichte eines jungen Mannes, der an seiner unerfüllten Liebe und an der Enge der bürgerlichen Gesellschaft zerbricht, wurde zum Inbegriff der Sturm-und-Drang-Empfindsamkeit und löste eine regelrechte „Werther-Manie" aus.</p>
        <p>Das Gedicht <strong>„Prometheus"</strong> (1774) gilt als eines der programmatischsten Werke der Epoche: Der Titan, der sich gegen Zeus auflehnt, verkörpert das Ideal des autonomen Genies, das sich keiner höheren Autorität beugt.</p>
        <h4>Weitere wichtige Werke der Sturm-und-Drang-Phase</h4>
        <p>„Willkommen und Abschied" (1771), „Mailied" (1771), „Wandrers Sturmlied" (1772), „Von deutscher Baukunst" (1772), „Urfaust" (1775), „Clavigo" (1774), „Stella" (1776).</p>
        <h4>Bedeutung</h4>
        <p>Goethe ist die zentrale Figur des Sturm und Drang. Seine Werke verbinden kraftvolle Emotion mit poetischer Meisterschaft. Nach seiner Übersiedlung nach Weimar 1775 wandte er sich zunehmend der Klassik zu, doch die Impulse des Sturm und Drang blieben in seinem Gesamtwerk lebendig.</p>
      `
    },
    schiller: {
      name: 'Friedrich Schiller',
      dates: '1759–1805',
      content: `
        <p>Friedrich Schiller wurde am 10. November 1759 in Marbach am Neckar geboren. Er wuchs unter der Tyrannei des württembergischen Herzogs Karl Eugen auf, der ihn zwang, die Militärakademie „Karlsschule" zu besuchen, und bestimmte, dass er Medizin studieren solle – ein Erlebnis, das Schillers lebenslange Rebellion gegen Autoritarismus und Unterdrückung grundlegte.</p>
        <p>Sein Erstlingswerk <strong>„Die Räuber"</strong> (1781) wurde bei der Uraufführung 1782 in Mannheim ein sensationeller Erfolg. Das Drama um den edlen Räuber Karl Moor, der gegen die korrupte Gesellschaft aufbegehrt, wurde zum Inbegriff des Sturm-und-Drang-Protests. Schiller war bei der Aufführung unerlaubt anwesend und wurde dafür mit Arrest bestraft.</p>
        <p>Es folgte <strong>„Kabale und Liebe"</strong> (1784), ein bürgerliches Trauerspiel, das die Standesschranken zwischen Adel und Bürgertum zum Thema macht. Die tragische Liebesgeschichte zwischen Ferdinand von Walter und der Musikertochter Luise Miller ist zugleich eine scharfe Kritik an der höfischen Willkür und Intrige.</p>
        <h4>Flucht und Neubeginn</h4>
        <p>Nach Konflikten mit dem Herzog floh Schiller 1782 aus Stuttgart. Es folgten Jahre der Unsicherheit, in denen er u.a. „Fiesco" (1783) und „Don Carlos" (1787) verfasste. Mit „Don Carlos" leitete er bereits seinen Übergang zur Weimarer Klassik ein.</p>
        <h4>Bedeutung</h4>
        <p>Schiller ist neben Goethe der bedeutendste Vertreter des Sturm und Drang im Drama. Seine frühen Werke zeichnen sich durch leidenschaftliche Sprache, titanische Helden und scharfe Gesellschaftskritik aus. Sein eigenes Schicksal – die Unterdrückung durch den Herzog – spiegelt die Themen seiner Dramen wider.</p>
      `
    },
    herder: {
      name: 'Johann Gottfried Herder',
      dates: '1744–1803',
      content: `
        <p>Johann Gottfried Herder wurde am 25. August 1744 in Mohrungen (Ostpreußen) geboren. Er studierte in Königsberg bei Immanuel Kant und entwickelte früh ein Interesse an Sprache, Geschichte und Volksdichtung. 1770 kam es in Straßburg zu der folgenreichen Begegnung mit dem jungen Goethe.</p>
        <p>Herder gilt als der <strong>wichtigste Theoretiker des Sturm und Drang</strong>. Seine Schrift <strong>„Abhandlung über den Ursprung der Sprache"</strong> (1772) war wegweisend: Er argumentierte, dass Sprache nicht göttlichen Ursprungs sei, sondern aus dem menschlichen Empfinden und Denken heraus entstehe.</p>
        <p>Die Aufsatzsammlung <strong>„Von deutscher Art und Kunst"</strong> (1773), zu der auch Goethe beitrug, wurde zum theoretischen Manifest des Sturm und Drang. Herder forderte eine Abkehr von der französischen Regelpoetik und eine Hinwendung zur Volkspoesie, zu Shakespeare und zur Kraft des individuellen Ausdrucks.</p>
        <h4>Schlüsselkonzepte</h4>
        <p>Herder prägte den Begriff der <strong>Volkspoesie</strong> und sammelte Volkslieder aus verschiedenen Kulturen. Er betonte die historische Eigenart jeder Kultur und jedes Volkes und legte damit den Grundstein für den Historismus. Sein Konzept des <strong>Organischen</strong> – Kulturen als lebendige, wachsende Organismen – wurde prägend für die Epoche.</p>
        <h4>Bedeutung</h4>
        <p>Ohne Herder wäre der Sturm und Drang nicht denkbar. Er lieferte das theoretische Fundament, inspirierte Goethe und eine ganze Generation junger Autoren. Seine Ideen wirkten weit über die Epoche hinaus in die Romantik und die moderne Kulturwissenschaft.</p>
      `
    },
    lenz: {
      name: 'Jakob Michael Reinhold Lenz',
      dates: '1751–1792',
      content: `
        <p>Jakob Michael Reinhold Lenz wurde am 23. Januar 1751 in Seßwegen (Livland, heute Lettland) geboren. Er studierte in Königsberg und ging 1771 als Begleiter zweier Adliger nach Straßburg, wo er zum Kreis um Goethe stieß.</p>
        <p>Lenz verfasste mit <strong>„Der Hofmeister oder Vorteile der Privaterziehung"</strong> (1774) eine Tragikomödie, die die Abhängigkeit des bürgerlichen Intellektuellen vom Adel schonungslos darstellt. Das Stück bricht radikal mit den Einheiten des klassischen Dramas.</p>
        <p>Sein zweites Hauptwerk <strong>„Die Soldaten"</strong> (1776) zeigt den Untergang einer bürgerlichen Familie durch die Verführung der Tochter durch einen Offizier. Es ist ein schonungsloses Sozialdrama, das die Ständegesellschaft anprangert und formal durch seine offene Dramenstruktur revolutionär wirkte.</p>
        <h4>Theoretische Schriften</h4>
        <p>In seinen <strong>„Anmerkungen übers Theater"</strong> (1774) formulierte Lenz eine eigenständige Dramentheorie: Er forderte ein Theater, das nicht auf Aristoteles, sondern auf Shakespeare aufbaue, und propagierte die Tragikomödie als zeitgemäße Form.</p>
        <h4>Tragisches Schicksal</h4>
        <p>Nach einem Zerwürfnis mit Goethe 1776 wurde Lenz aus Weimar ausgewiesen. Es folgten Jahre zunehmender psychischer Instabilität. Georg Büchners Novelle „Lenz" (1839) setzte ihm später ein literarisches Denkmal. Lenz starb verarmt und vergessen am 4. Juni 1792 in Moskau.</p>
      `
    },
    klinger: {
      name: 'Friedrich Maximilian Klinger',
      dates: '1752–1831',
      content: `
        <p>Friedrich Maximilian Klinger wurde am 17. Februar 1752 in Frankfurt am Main geboren. Aus ärmlichen Verhältnissen stammend, studierte er Jura in Gießen und gehörte zum engsten Freundeskreis des jungen Goethe.</p>
        <p>Sein Drama <strong>„Sturm und Drang"</strong> (1776, ursprünglich „Wirrwarr") gab der gesamten Epoche ihren Namen. Das Stück, das im Amerika des Unabhängigkeitskrieges spielt, zeigt titanische Charaktere im Kampf mit einer feindlichen Welt. Christoph Kaufmann schlug den Titel „Sturm und Drang" vor.</p>
        <p>Weitere wichtige Dramen: <strong>„Die Zwillinge"</strong> (1776), ein Drama über feindliche Brüder, und <strong>„Die neue Arria"</strong> (1776).</p>
        <h4>Späteres Leben</h4>
        <p>Klinger ging nach Russland, wo er eine bemerkenswerte militärische und administrative Karriere machte. Er stieg bis zum Generalleutnant auf und wurde Kurator der Universität Dorpat. In seinen späteren Romanen wandte er sich zunehmend philosophischen Fragen zu. Er starb am 25. Februar 1831 in Dorpat.</p>
      `
    },
    buerger: {
      name: 'Gottfried August Bürger',
      dates: '1747–1794',
      content: `
        <p>Gottfried August Bürger wurde am 31. Dezember 1747 in Molmerswende (Harz) geboren. Er studierte in Halle und Göttingen und war als Amtmann tätig.</p>
        <p>Bürger wurde vor allem durch seine <strong>Balladen</strong> berühmt, insbesondere die <strong>„Lenore"</strong> (1773), die als eine der bedeutendsten deutschen Kunstballaden gilt. Die Geschichte der Braut, die mit dem toten Geliebten auf einem Geisterpferd reitet, faszinierte durch ihre mitreißende Sprache und ihren Volkston.</p>
        <p>Herders Forderung nach einer volkstümlichen Dichtung setzte Bürger wie kein anderer um. Seine Balladen verbinden Elemente der Volkspoesie mit kunstvoller Gestaltung und starker Emotionalität. Auch seine Bearbeitung der <strong>„Abenteuer des Freiherrn von Münchhausen"</strong> (1786) wurde weltberühmt.</p>
        <h4>Bedeutung</h4>
        <p>Bürger gilt als der bedeutendste Balladendichter des Sturm und Drang. Er verwirklichte Herders Ideal einer volkstümlichen, lebendigen Dichtung und beeinflusste die Balladen-Tradition des 19. Jahrhunderts maßgeblich.</p>
      `
    }
  };

  document.querySelectorAll('.bio-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.bio;
      const data = bioData[id];
      if (!data) return;
      modalContent.innerHTML = `
        <button class="modal-close" onclick="document.getElementById('modal-overlay').classList.remove('active')">&times;</button>
        <h2>${data.name}</h2>
        <span class="bio-dates">${data.dates}</span>
        ${data.content}
      `;
      modalOverlay.classList.add('active');
    });
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('active');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modalOverlay.classList.remove('active');
  });
});
