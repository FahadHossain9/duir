'use client';

import { useState } from 'react';
import Link from 'next/link';

interface DropdownItem {
  text: string;
  url: string;
}

interface NavItem {
  text: string;
  url: string;
  has_dropdown: boolean;
  dropdown_items?: DropdownItem[];
}

const navbarData: NavItem[] = [
  {
    text: 'The DUIR',
    url: '/category/the-duir',
    has_dropdown: true,
    dropdown_items: [
      { text: 'About DUIR', url: '/about-us' },
      { text: 'Historical Overview', url: '/historical-overview-duir' },
      { text: 'Message from the Chair', url: '/message-from-the-chair' },
    ],
  },
  {
    text: 'Academic',
    url: '/academic',
    has_dropdown: true,
    dropdown_items: [
      { text: 'Admission and Aid', url: '/admission-and-aid' },
      { text: 'BSS Programme', url: '/bss-programme' },
      { text: 'MSS Programme', url: '/mss-programme' },
      { text: 'M.Phil. Programme', url: '/m-phil-program' },
      { text: 'PhD. Programme', url: '/phd-programme' },
      { text: 'Professional Masters (PMIR)', url: '/pmir' },
      { text: 'Post-Graduate Diploma (PGDIR)', url: '/post-graduate-diploma-program-pgdir' },
      { text: 'Syllabi & Curricula', url: '/category/syllabi-curricula' },
      { text: 'Rules and Regulations', url: '/category/rules-and-regulations' },
    ],
  },
  {
    text: 'Research',
    url: '/category/research',
    has_dropdown: true,
    dropdown_items: [
      { text: 'Research Capacity', url: '/' },
      { text: 'Selected Projects', url: '/research-projects' },
    ],
  },
  {
    text: 'Publication',
    url: '/category/publication',
    has_dropdown: true,
    dropdown_items: [
      { text: 'Journal of International Relations (JIR)', url: '/magazines-newsletters-journals' },
      { text: 'Current Issue of JIR', url: '/current-issue-of-jir' },
      { text: 'Previous Issue of JIR', url: '/previous-issue-of-jir' },
      { text: "Students' Journal: The Nation", url: '/students-journal-nation' },
      { text: 'Selected Books/Articles/Reports', url: '/selected-booksarticlesreports' },
      { text: 'Selected Theses Papers', url: '/selected-theses-papers' },
    ],
  },
  {
    text: 'People',
    url: '/category/people',
    has_dropdown: true,
    dropdown_items: [
      { text: 'Faculty Members', url: '/people-faculty-members' },
      { text: 'Student Advisors', url: '/student-adviser' },
      { text: 'Batch Coordinators', url: '/batch-coordinators' },
      { text: 'Staffs', url: '/office-staff' },
    ],
  },
  {
    text: 'Facilities',
    url: '/category/facilities',
    has_dropdown: true,
    dropdown_items: [
      { text: 'Library and E-resources', url: '/library-e-resources-2' },
      { text: 'Computer Lab', url: '/computer-lab' },
      { text: 'Foreign Language', url: '/foreign-language' },
      { text: 'Visiting Fellows and Faculties', url: '/visiting-fellows-faculties' },
      { text: 'Award and Scholarship', url: '/award-and-scholarship' },
      { text: 'Financial Assistance', url: '/financial-assistance' },
    ],
  },
  {
    text: 'Students',
    url: '/category/career',
    has_dropdown: true,
    dropdown_items: [
      { text: 'Student Stories', url: '/student-stories' },
      { text: 'Academic Advising', url: '/academic-advising-and-student-counseling' },
      { text: 'Campus Life Advising', url: '/campus-life-advising' },
      { text: 'Clubs and Study Groups', url: '/clubs-and-study-groups' },
      { text: 'Health and Support', url: '/health-and-support' },
      { text: 'Activities', url: '/category/activities' },
    ],
  },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMouseEnter = (text: string) => {
    setOpenDropdown(text);
  };

  const handleMouseLeave = () => {
    setOpenDropdown(null);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
              <div className="bg-blue-700 text-white px-3 py-1.5 font-bold text-lg">
                DU
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold text-gray-900 leading-tight">University of Dhaka</span>
                <span className="text-xs text-gray-600 leading-tight">International Relations</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navbarData.map((item) => (
              <div
                key={item.text}
                className="relative"
                onMouseEnter={() => item.has_dropdown && handleMouseEnter(item.text)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.url}
                  className="px-3 py-2 text-gray-700 hover:text-blue-600 text-sm font-medium transition-colors flex items-center space-x-1"
                >
                  <span>{item.text}</span>
                  {item.has_dropdown && (
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.has_dropdown && openDropdown === item.text && (
                  <div className="absolute left-0 mt-1 w-64 bg-white rounded border border-gray-200 shadow-lg py-1 z-50">
                    {item.dropdown_items?.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.text}
                        href={dropdownItem.url}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                      >
                        {dropdownItem.text}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/signin"
              className="ml-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            {navbarData.map((item) => (
              <div key={item.text} className="border-b border-gray-200">
                <Link
                  href={item.url}
                  className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium"
                  onClick={() => !item.has_dropdown && setMobileMenuOpen(false)}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.text}</span>
                    {item.has_dropdown && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setOpenDropdown(openDropdown === item.text ? null : item.text);
                        }}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </Link>
                {item.has_dropdown && openDropdown === item.text && (
                  <div className="bg-gray-50 pl-4">
                    {item.dropdown_items?.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.text}
                        href={dropdownItem.url}
                        className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {dropdownItem.text}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/signin"
              className="block mt-4 mx-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
