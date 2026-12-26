// All site copy that repeats. Edit text here; the layout follows.
window.CONTENT = {
  // [what the client gains, explanation, service name, examples]
  services: [
    ['Everyone works in one place', 'No more lost papers, repeated phone calls or five versions of one spreadsheet. Your whole team works in a single system, from any device.', 'Web applications', 'management systems, customer portals, dashboards'],
    ['One record you can believe', 'Every customer, payment and product is entered once and kept consistent. When someone asks a question, the answer is already there.', 'Databases', 'design, data migration, performance'],
    ['Answers before you ask', 'See what came in, what went out and who still owes you. Print it or send it with your organization name on every page.', 'Reporting', 'print, PDF, Excel and CSV'],
    ['A team that feels ready', 'Your people learn the system with their own daily work, and they know who to ask when a question comes up.', 'Training and support', 'workshops, written guides, follow-up'],
  ],
  promises: [
    ['One direct contact', 'You talk to the engineer, not to a chain of messengers.'],
    ['Written updates', 'At every stage you read what is finished, what is next and what I need from you.'],
    ['Plain language', 'I explain choices in words you can use with your own team.'],
    ['Decisions confirmed', 'Every change we agree is written down, so nobody has to rely on memory.'],
  ],
  // Sample conversation. me = Eng. Zakariye
  chat: [
    ['me', 'Good morning. The sales screen is ready for you to try. Next, I will build the receipt.'],
    ['client', 'It looks good. Can the receipt show the customer’s phone number?'],
    ['me', 'Yes. I have added it to this stage and noted the change in our plan.'],
    ['client', 'Thank you. Now I know exactly where we are.'],
  ],
  sources: [['PHP', 'https://www.php.net'], ['Tailwind CSS', 'https://tailwindcss.com'], ['jQuery', 'https://jquery.com'], ['DataTables', 'https://datatables.net'], ['FPDF', 'http://www.fpdf.org']],
  faq: [
    ['How much will my system cost?', 'It depends on what the system must do. You receive a written scope and price before development begins, and a larger system can be divided into stages.'],
    ['What if I am not technical?', 'You do not need to be. You explain how your business works, and I turn that into screens you can see and approve.'],
    ['Will the system belong to me?', 'Yes. The source code, the database and the documentation are handed over to you when the project is complete.'],
    ['What happens after launch?', 'Your team is trained first. Support, updates and future improvements are agreed in your proposal, so you know who to call.'],
  ],
  // Completed projects. Add another object to show one more.
  done: [
    { art: 'water', name: 'Water Billing System', line: 'From the meter reading to a clear balance',
      text: 'A water provider serves many homes and must charge each one correctly. The office enters the previous and current meter readings with the rate, and the system keeps each charge, receipt and customer balance together. A dashboard compares what was charged with what was received over the last 12 months.',
      parts: ['Customers by zone', 'Meter readings and charges', 'Receipts and discounts', 'Customer statements', 'Balance reports', 'Suppliers and payments', 'Employees and salaries', 'Print, PDF, Excel and CSV'], stack: 'PHP, MySQL, jQuery, DataTables' },
  ],
  // Projects still being built. Move an object to "done" when it is finished.
  building: [
    { art: 'estate', name: 'Darusalaam Real Estate', line: 'Every house, tenant and payment in one system',
      text: 'Property work depends on accurate records. This system is being built to connect each block and house to its customer, monthly charges and receipts, so the office can see who lives where and what is still owed.',
      parts: ['Blocks and houses', 'Customers', 'Rent records', 'Monthly charges', 'Receipts', 'Bank accounts', 'Customer statements', 'Employees and salaries'], stack: 'PHP, MySQL' },
  ],
  phases: [
    { name: 'First', why: 'Every strong business begins here: clear money and clear reports.', items: [
      { art: 'reports', name: 'SmartCode Reports', line: 'Prepare it once. Deliver it everywhere.', problem: 'Teams rebuild the same report by hand for every audience, and the versions disagree.', first: 'Automatic headers, date periods, and print, PDF, Excel and CSV copies.', stack: 'PHP, SQL, FPDF, DataTables' },
      { art: 'books', name: 'SmartCode Books', line: 'Know your cash position every single day.', problem: 'Owners learn about a cash shortage only after it has arrived.', first: 'Invoices, expenses, customer balances and a daily cash position.', stack: 'PHP, SQL, Tailwind CSS, jQuery' },
    ] },
    { name: 'Next', why: 'These take on the daily work that consumes the most time and causes the most mistakes.', items: [
      { art: 'import', name: 'SmartCode Import', line: 'Years of messy spreadsheets, finally in order.', problem: 'Migrations stall on duplicates and missing values.', first: 'Column matching, validation and full undo.', stack: 'PHP, SQL, jQuery' },
      { art: 'stock', name: 'SmartCode Stock', line: 'Know what to reorder before the shelf is empty.', problem: 'Shelves run empty while slow items tie up capital.', first: 'Barcode sales, reorder alerts and stock counts.', stack: 'PHP, SQL, JavaScript' },
      { art: 'payroll', name: 'SmartCode Payroll', line: 'Correct salaries, on time, with proof.', problem: 'Manual calculations lead to disputes and late salaries.', first: 'Salary rules, approvals and printable payslips.', stack: 'PHP, SQL, FPDF' },
      { art: 'shield', name: 'SmartCode Shield', line: 'Find the weak door before someone else does.', problem: 'Most teams discover weak access controls after an incident.', first: 'Guided checklist, risk score and action plan.', stack: 'PHP, SQL, DataTables' },
    ] },
    { name: 'Later', why: 'These bring the same reliable foundation to schools, clinics and growing teams.', items: [
      { art: 'school', name: 'SmartCode School', line: 'One school, one complete record.', problem: 'Parents and staff work from different records.', first: 'Registers, fee balances and report cards.', stack: 'PHP, SQL, DataTables' },
      { art: 'academy', name: 'SmartCode Academy', line: 'Learn to code by writing code.', problem: 'Beginners watch tutorials but rarely practice.', first: 'A web and SQL course with checked exercises.', stack: 'JavaScript, PHP, SQL' },
      { art: 'clinic', name: 'SmartCode Clinic', line: 'Shorter waits and calmer waiting rooms.', problem: 'Patients wait for hours without information.', first: 'Booking, queue tickets and a waiting room screen.', stack: 'PHP, SQL, JavaScript' },
      { art: 'ask', name: 'SmartCode Ask', line: 'Ask your business a question. Get an answer.', problem: 'Managers wait days for a simple figure.', first: 'Read-only questions with the source records shown.', stack: 'PHP, SQL, AI model API' },
    ] },
  ],
  steps: [
    ['Listen', 'You describe how your business works today and what is holding it back. We agree on the result that matters most.', 'Written scope and price'],
    ['Design', 'You see the main screens before they are built, and change them while changes are still easy.', 'Screens you approve'],
    ['Build', 'Your system grows in short stages. You try each part yourself and tell me what to improve.', 'Working parts to test'],
    ['Launch', 'Your data is moved in, your team is trained and the finished system is handed over to you.', 'Training, guides and code'],
  ],
  tools: [
    ['Interface', 'Tailwind CSS, JavaScript, jQuery, responsive dashboard layouts'],
    ['Server', 'PHP, user accounts, integrations with other services'],
    ['Data', 'SQL, relational design, DataTables, imports and migration'],
    ['Reporting', 'FPDF, Excel and CSV exports, print layouts, dynamic headers'],
    ['Handover', 'Source code, documentation, data export, user guides'],
    ['Teaching', 'Workshops, written guides, code reviews, mentoring'],
  ],
};
