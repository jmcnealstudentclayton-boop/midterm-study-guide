/* ============================
   Database Midterm Study Guide
   Main application JavaScript
   ============================ */

// ── Dark mode ──
const html = document.documentElement;
const stored = localStorage.getItem('theme');
if (stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
	html.classList.add('dark');
}
document.getElementById('darkToggle').addEventListener('click', function () {
	html.classList.toggle('dark');
	localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
});

// ── Mobile nav toggle ──
document.getElementById('navToggle').addEventListener('click', function () {
	const sb = document.getElementById('sidebar');
	sb.classList.toggle('hidden');
	if (!sb.classList.contains('hidden')) {
		sb.classList.add('fixed','inset-0','z-40','bg-white','dark:bg-gray-950','p-6','overflow-y-auto','md:static','md:p-0','md:bg-transparent');
		sb.classList.remove('w-56');
	} else {
		sb.classList.remove('fixed','inset-0','z-40','bg-white','dark:bg-gray-950','p-6','overflow-y-auto','md:static','md:p-0','md:bg-transparent');
		sb.classList.add('w-56');
	}
});

// ── Collapsible sections ──
function toggleSection(id, btn) {
	var el = document.getElementById(id);
	el.classList.toggle('open');
	var chev = btn.querySelector('.chevron');
	chev.style.transform = el.classList.contains('open') ? 'rotate(0deg)' : 'rotate(-90deg)';
}
// expose globally so onclick="" attributes work
window.toggleSection = toggleSection;

// ── Active nav on scroll (IntersectionObserver) ──
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-link');
var obs = new IntersectionObserver(function (entries) {
	entries.forEach(function (e) {
		if (e.isIntersecting) {
			navLinks.forEach(function (l) {
				l.classList.remove('active','text-indigo-600','dark:text-indigo-400','font-semibold');
			});
			var a = document.querySelector('.nav-link[href="#' + e.target.id + '"]');
			if (a) a.classList.add('active','text-indigo-600','dark:text-indigo-400','font-semibold');
		}
	});
}, { rootMargin: '-20% 0px -60% 0px' });
sections.forEach(function (s) { obs.observe(s); });

// ── Back-to-top button ──
var btt = document.getElementById('backToTop');
window.addEventListener('scroll', function () {
	if (window.scrollY > 400) { btt.classList.remove('hidden'); btt.classList.add('flex'); }
	else { btt.classList.add('hidden'); btt.classList.remove('flex'); }
});
btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

// ── Quiz progress bar ──
var totalQ = 25;
var mcCount = 15;

// Track progress — radios + textareas
function updateQuizProgress() {
	var ans = 0;
	for (var i = 1; i <= mcCount; i++) {
		if (document.querySelector('input[name="q'+i+'"]:checked')) ans++;
	}
	for (var i = mcCount + 1; i <= totalQ; i++) {
		var ta = document.querySelector('textarea[name="q'+i+'"]');
		if (ta && ta.value.trim().length > 0) ans++;
	}
	document.getElementById('quizProgress').style.width = (ans / totalQ * 100) + '%';
	document.getElementById('quizProgressText').textContent = ans + ' / ' + totalQ;
}
document.getElementById('quizForm').addEventListener('change', updateQuizProgress);
document.getElementById('quizForm').addEventListener('input', updateQuizProgress);

// ── Quiz data (15 MC + 10 Written) ──
var quizData = [
	{ name:'q1',  type:'mc', answer:'b', explanation:'X \u2192 Y means X functionally determines Y.' },
	{ name:'q2',  type:'mc', answer:'a', explanation:'2NF = 1NF + no partial dependencies on part of a composite key.' },
	{ name:'q3',  type:'mc', answer:'b', explanation:'3NF is violated by transitive dependencies.' },
	{ name:'q4',  type:'mc', answer:'b', explanation:'BCNF requires the determinant X to be a superkey.' },
	{ name:'q5',  type:'mc', answer:'b', explanation:'HAVING filters groups after GROUP BY.' },
	{ name:'q6',  type:'mc', answer:'c', explanation:'4NF focuses on removing multivalued dependencies.' },
	{ name:'q7',  type:'mc', answer:'b', explanation:'This is a closed-book, paper exam.' },
	{ name:'q8',  type:'mc', answer:'b', explanation:'LIKE is used for SQL pattern matching.' },
	{ name:'q9',  type:'mc', answer:'b', explanation:'Attribute closure computes all attributes determinable from a set of attributes under given FDs.' },
	{ name:'q10', type:'mc', answer:'c', explanation:'A\u2192B gives B, B\u2192C gives C, A\u2192D gives D. So {A}+ = {A,B,C,D}.' },
	{ name:'q11', type:'mc', answer:'b', explanation:'A candidate key is a minimal superkey \u2014 removing any attribute makes it no longer a superkey.' },
	{ name:'q12', type:'mc', answer:'b', explanation:'JOIN combines rows from two tables based on a matching condition.' },
	{ name:'q13', type:'mc', answer:'c', explanation:'1NF requires every cell to be atomic \u2014 a comma-separated list violates that.' },
	{ name:'q14', type:'mc', answer:'b', explanation:'COUNT(*) returns the number of rows matching the WHERE condition.' },
	{ name:'q15', type:'mc', answer:'c', explanation:'BCNF requires that for every FD X\u2192Y, X must be a superkey.' },
	{ name:'q16', type:'written', keywords:['determines','value','same','attribute'],
	  modelAnswer:'A functional dependency X \u2192 Y means that for any two tuples, if they have the same value for X they must also have the same value for Y. X uniquely determines Y.' },
	{ name:'q17', type:'written', keywords:['a','b','c','d'],
	  modelAnswer:'Start with {A,B}. AB\u2192C adds C \u2192 {A,B,C}. C\u2192D adds D \u2192 {A,B,C,D}. D\u2192A already in set. {A,B}\u207A = {A,B,C,D}.' },
	{ name:'q18', type:'written', keywords:['select','from','students','where','gpa'],
	  modelAnswer:'SELECT * FROM Students WHERE GPA > 3.5;' },
	{ name:'q19', type:'written', keywords:['where','having','group','rows','aggregate'],
	  modelAnswer:'WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY and can use aggregate functions like COUNT or SUM.' },
	{ name:'q20', type:'written', keywords:['a','candidate','key'],
	  modelAnswer:'{A} is the only candidate key. A\u2192B and B\u2192C, so A\u207A = {A,B,C} = all attributes.' },
	{ name:'q21', type:'written', keywords:['select','join','on','customerid'],
	  modelAnswer:'SELECT o.OrderID, c.CustomerName FROM Orders o INNER JOIN Customers c ON o.CustomerID = c.CustomerID;' },
	{ name:'q22', type:'written', keywords:['non-key','depends','key','through'],
	  modelAnswer:'A transitive dependency is when a non-key attribute depends on the primary key only through another non-key attribute. Example: EmpID \u2192 DeptID \u2192 DeptName \u2014 DeptName depends on EmpID transitively via DeptID.' },
	{ name:'q23', type:'written', keywords:['instructor','course','superkey','prime'],
	  modelAnswer:'Instructor \u2192 Course means Instructor is a determinant but NOT a superkey, violating BCNF. However, Course is a prime attribute (part of candidate key {Student, Course}), so 3NF is not violated \u2014 3NF allows a non-superkey determinant when the dependent is prime.' },
	{ name:'q24', type:'written', keywords:['select','join','group','having','count'],
	  modelAnswer:'SELECT d.DeptName FROM Departments d JOIN Employees e ON d.DeptID = e.DeptID GROUP BY d.DeptName HAVING COUNT(*) > 5;' },
	{ name:'q25', type:'written', keywords:['4nf','multivalued','split','independent'],
	  modelAnswer:'Violates 4NF \u2014 two independent multivalued dependencies: CourseID \u21A0 Textbook and CourseID \u21A0 Instructor. Fix by splitting into CourseTextbooks(CourseID, Textbook) and CourseInstructors(CourseID, Instructor).' }
];

// ── Quiz grading ──
document.getElementById('gradeBtn').addEventListener('click', function () {
	var form = document.getElementById('quizForm');
	var fsets = form.querySelectorAll('.quiz-q');
	var mcScore = 0, writtenAttempted = 0, fb = [];

	quizData.forEach(function (q, i) {
		var fs = fsets[i];
		var num = i + 1;
		fs.classList.remove('answer-correct','answer-incorrect','answer-missed','answer-written');

		if (q.type === 'mc') {
			var sel = form.querySelector('input[name="'+q.name+'"]:checked');
			if (sel && sel.value === q.answer) {
				mcScore++;
				fs.classList.add('answer-correct');
				fb.push('<li class="flex items-start gap-2"><span class="text-emerald-500 font-bold">&#10003;</span><span><strong>Q'+num+':</strong> Correct!</span></li>');
			} else if (!sel) {
				fs.classList.add('answer-missed');
				fb.push('<li class="flex items-start gap-2"><span class="text-amber-500 font-bold">&#9888;</span><span><strong>Q'+num+':</strong> No answer. '+q.explanation+'</span></li>');
			} else {
				fs.classList.add('answer-incorrect');
				fb.push('<li class="flex items-start gap-2"><span class="text-red-500 font-bold">&#10007;</span><span><strong>Q'+num+':</strong> Incorrect. '+q.explanation+'</span></li>');
			}
		} else {
			var ta = form.querySelector('textarea[name="'+q.name+'"]');
			var userAns = ta ? ta.value.trim() : '';
			if (!userAns) {
				fs.classList.add('answer-missed');
				fb.push('<li class="flex items-start gap-2"><span class="text-amber-500 font-bold">&#9888;</span><span><strong>Q'+num+' <span class="text-violet-600 dark:text-violet-400">(Written)</span>:</strong> No answer.<br><em class="text-gray-500">Model answer:</em> '+q.modelAnswer+'</span></li>');
			} else {
				writtenAttempted++;
				var lower = userAns.toLowerCase();
				var hits = 0;
				q.keywords.forEach(function (kw) { if (lower.indexOf(kw.toLowerCase()) >= 0) hits++; });
				if (hits >= Math.ceil(q.keywords.length * 0.5)) {
					fs.classList.add('answer-correct');
					fb.push('<li class="flex items-start gap-2"><span class="text-emerald-500 font-bold">&#10003;</span><span><strong>Q'+num+' <span class="text-violet-600 dark:text-violet-400">(Written)</span>:</strong> Looks good! Verify against the model answer.<br><em class="text-gray-500">Model answer:</em> '+q.modelAnswer+'</span></li>');
				} else {
					fs.classList.add('answer-written');
					fb.push('<li class="flex items-start gap-2"><span class="text-violet-500 font-bold">&#9998;</span><span><strong>Q'+num+' <span class="text-violet-600 dark:text-violet-400">(Written)</span>:</strong> Compare your answer with the model answer.<br><em class="text-gray-500">Model answer:</em> '+q.modelAnswer+'</span></li>');
				}
			}
		}
	});

	var pct = Math.round(mcScore / mcCount * 100);
	document.getElementById('scoreNum').textContent = mcScore + '/' + mcCount;
	document.getElementById('scoreText').textContent = pct + '% MC \u2014 ' + (pct >= 80 ? 'Great job!' : pct >= 50 ? 'Keep studying!' : 'Review the guide again.');
	document.getElementById('scoreMsg').textContent = mcScore + ' of ' + mcCount + ' MC correct \u00B7 ' + writtenAttempted + ' of 10 written attempted';
	document.getElementById('feedbackList').innerHTML = fb.join('');

	var ring = document.getElementById('scoreRing');
	ring.className = 'relative flex items-center justify-center w-16 h-16 rounded-full border-4 ' +
		(pct >= 80 ? 'border-emerald-500' : pct >= 50 ? 'border-amber-500' : 'border-red-500');
	document.getElementById('scoreNum').className = 'text-xl font-bold ' +
		(pct >= 80 ? 'text-emerald-600 dark:text-emerald-400' : pct >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400');

	var res = document.getElementById('quizResult');
	res.classList.remove('hidden');
	res.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// ── Quiz reset ──
document.getElementById('resetBtn').addEventListener('click', function () {
	document.getElementById('quizResult').classList.add('hidden');
	document.getElementById('quizProgress').style.width = '0%';
	document.getElementById('quizProgressText').textContent = '0 / ' + totalQ;
	document.querySelectorAll('.quiz-q').forEach(function (fs) {
		fs.classList.remove('answer-correct','answer-incorrect','answer-missed','answer-written');
	});
	document.querySelectorAll('#quizForm textarea').forEach(function (ta) { ta.value = ''; });
});
