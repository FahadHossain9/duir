import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Home() {
  // Actual announcements from the website
  const announcements = [
    {
      id: 1,
      title: '100th Birth Anniversary of Bangabandhu Sheikh Mujibur Rahman: Academic Essay Competition for the Students',
      excerpt: 'The Department of International Relations, University of Dhaka, Bangladesh has undertaken an initiative to commemorate the birth centenary of the Father of the Nation.',
      date: '2019',
      category: 'Announcement',
      url: '/100th-birth-anniversary-of-bangabandhu-academic-essay-competition-for-the-students',
    },
    {
      id: 2,
      title: 'PGDIR Admission Announcement Spring 2022',
      excerpt: 'Admission Announcement Post graduate Diploma in International Relations Department. (PGDIR) Spring 2022.',
      date: '2022',
      category: 'Admission',
      url: '/pgdir-admission-announcement-spring-2020',
    },
    {
      id: 3,
      title: 'Admission Announcement 8th Batch, Spring 2020 Professional Masters in International Relations (PMIR)',
      excerpt: 'The Department of International Relations, University of Dhaka invites applications from the interested candidates for admission in Professional Masters in International Relations (PMIR).',
      date: '2020',
      category: 'Admission',
      url: '/admission-announcement-8-th-batch-spring-2020-professional-masters-in-international-relations-pmir',
    },
    {
      id: 4,
      title: 'Postgraduate Diploma in International Relations (PGDIR): Application Process for Spring 2017 Admission is Now Open',
      excerpt: 'Postgraduate Diploma in International Relations (PGDIR): Application Process for Spring 2017 Admission Announcement.',
      date: '2017',
      category: 'Admission',
      url: '/postgraduate-diploma-in-international-relations-pgdir-application-process-for-spring-2017-admission-is-now-open',
    },
  ];

  // Actual programs from the website
  const programs = [
    {
      title: 'Bachelor of Social Sciences (Honours)',
      description: 'Four-year degree programme consisting of 8 semesters with 32 course units (128 credits). Approximately 80 students admitted annually.',
      duration: '4 Years',
      credits: '128 Credits',
      link: '/bachelor-social-sciences-honors',
    },
    {
      title: 'Master of Social Sciences (MSS)',
      description: 'Graduate programme in International Relations offering advanced studies in the discipline.',
      duration: '2 Years',
      credits: 'Masters Level',
      link: '/master-social-sciences-mss',
    },
    {
      title: 'M.Phil. Programme',
      description: 'Master of Philosophy programme for research-oriented students pursuing advanced research.',
      duration: '2 Years',
      credits: 'Research Based',
      link: '/master-philosophy-m-phil',
    },
    {
      title: 'Ph.D. Programme',
      description: 'Doctor of Philosophy programme for advanced research scholars in International Relations.',
      duration: '3-5 Years',
      credits: 'Research Based',
      link: '/doctor-philosophy-ph-d',
    },
    {
      title: 'Professional Masters in International Relations (PMIR)',
      description: 'Professional programme designed for working professionals seeking advanced knowledge in IR.',
      duration: '2 Years',
      credits: 'Professional',
      link: '/pmir',
    },
    {
      title: 'Post-Graduate Diploma (PGDIR)',
      description: 'Postgraduate Diploma in International Relations for professionals and graduates.',
      duration: '1 Year',
      credits: 'Diploma',
      link: '/post-graduate-diploma-program-pgdir',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - More authentic and less flashy */}
      <section className="bg-white border-b border-gray-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Department of International Relations
          </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-2">
              University of Dhaka
            </p>
            <p className="text-base text-gray-600 max-w-3xl mx-auto mb-8">
              Established in 1947 as the first academic department in South Asia to offer International Relations as a separate discipline
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/admission-and-aid"
                className="px-6 py-3 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors"
              >
                Admission Information
              </Link>
              <Link
                href="/about-us"
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded font-medium hover:bg-gray-200 transition-colors"
              >
                About the Department
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Real content from the website */}
      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              About DUIR
            </h2>
            <div className="prose max-w-none text-gray-700 leading-relaxed">
              <p className="mb-4">
                The Department of International Relations, University of Dhaka (DUIR) is one of the foremost disciplines of higher education in Bangladesh that belongs to the Faculty of Social Sciences. Located in Dhaka, the capital city, the Department has had a relatively long history and recognized tradition, since its establishment in 1947 as the first of its kind in South Asia.
              </p>
              <p className="mb-4">
                The Department plays a leading role in Bangladesh and beyond, particularly in the fields of security, diplomacy, foreign policy, governance, international development and multilateral cooperation.
              </p>
              <p>
                From its very inception, the Department was committed to develop skilled personnel primarily for diplomatic, political and international administrative/business services. The DUIR admitted students to Masters Programme in IR from the academic session 1947-48.
              </p>
            </div>
            <Link
              href="/about-us"
              className="inline-block mt-6 text-blue-600 hover:text-blue-700 font-medium"
            >
              Read more about DUIR →
            </Link>
          </div>
        </div>
      </section>

      {/* Academic Programs Section - Real program details */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Academic Programs
            </h2>
            <p className="text-gray-600">
              The Department offers comprehensive programs from undergraduate to doctoral levels
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Link
                key={index}
                href={program.link}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-500 hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600">
                  {program.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                  {program.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-gray-100">
                  <span>{program.duration}</span>
                  <span>{program.credits}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/admission-and-aid"
              className="inline-block px-6 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors"
            >
              Admission & Aid Information
            </Link>
          </div>
        </div>
      </section>

      {/* Announcements Section - Real announcements from website */}
      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Announcements
            </h2>
            <p className="text-gray-600">
              Latest updates and important notices from the Department
            </p>
          </div>
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <Link
                key={announcement.id}
                href={announcement.url}
                className="block bg-white border border-gray-200 rounded-lg p-5 hover:border-blue-500 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                    {announcement.category}
                  </span>
                  <span className="text-sm text-gray-500">{announcement.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600">
                  {announcement.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {announcement.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links Section - More practical and less flashy */}
      <section className="py-12 lg:py-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              href="/admission-and-aid"
              className="p-4 border border-gray-200 rounded hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
            >
              <div className="font-medium text-gray-900">Admissions</div>
            </Link>
            <Link
              href="/people-faculty-members"
              className="p-4 border border-gray-200 rounded hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
            >
              <div className="font-medium text-gray-900">Faculty</div>
            </Link>
            <Link
              href="/library-e-resources-2"
              className="p-4 border border-gray-200 rounded hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
            >
              <div className="font-medium text-gray-900">Library</div>
            </Link>
            <Link
              href="/category/research"
              className="p-4 border border-gray-200 rounded hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
            >
              <div className="font-medium text-gray-900">Research</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer - Actual contact info from website */}
      <footer className="bg-gray-800 text-gray-300 py-10 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-3">Contact Information</h3>
              <p className="text-sm mb-1">5th Floor, Social Sciences Faculty Building</p>
              <p className="text-sm mb-1">University of Dhaka, Dhaka-1000, Bangladesh</p>
              <p className="text-sm mb-1">Phone: +880-2-9613661 (direct)</p>
              <p className="text-sm mb-1">PABX: +880-2-9661921-70 ext. 6541</p>
              <p className="text-sm mb-1">Fax: +880-2-8615583</p>
              <p className="text-sm">Email: ir@du.ac.bd</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about-us" className="hover:text-white">
                    About DUIR
                  </Link>
                </li>
                <li>
                  <Link href="/admission-and-aid" className="hover:text-white">
                    Admission & Aid
                  </Link>
                </li>
                <li>
                  <Link href="/category/research" className="hover:text-white">
                    Research
                  </Link>
                </li>
                <li>
                  <Link href="/category/publication" className="hover:text-white">
                    Publications
                  </Link>
                </li>
                <li>
                  <Link href="/people-faculty-members" className="hover:text-white">
                    Faculty Members
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Department</h3>
              <p className="text-sm mb-3">
                Established in 1947, the Department of International Relations is the first academic department in South Asia to offer IR as a separate discipline.
              </p>
            </div>
          </div>
          <div className="pt-6 border-t border-gray-700 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} University of Dhaka. Department of International Relations. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
