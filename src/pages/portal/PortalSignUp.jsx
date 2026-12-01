import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { PageHeader } from '../../components/SharedUI'
import { buildPortalAuthUrl, getSafeReturnPath } from '../../lib/portalApps'
import { useNoIndex } from './useNoIndex'

const SCHOOL_EMAIL_REGEX = /^[^@\s]+@msugensan\.edu\.ph$/i
const STUDENT_ID_REGEX = /^\d{4}-\d{4}$/
const YEAR_LEVELS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Other']

function cleanWhitespace(value) {
  return (value || '').trim().replace(/\s+/g, ' ')
}

function buildCanonicalFullName(firstName, middleName, surname) {
  const first = cleanWhitespace(firstName)
  const middle = cleanWhitespace(middleName)
  const last = cleanWhitespace(surname)
  if (!first || !last) return ''
  if (!middle) return `${first} ${last}`
  const initial = middle.replace(/^\.+/, '').charAt(0).toUpperCase()
  return initial ? `${first} ${initial}. ${last}` : `${first} ${last}`
}

export default function PortalSignUp() {
  useNoIndex()
  const { user, loading, signUp } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const returnPath = getSafeReturnPath(searchParams.get('next'), '/portal')

  const [surname, setSurname] = useState('')
  const [firstName, setFirstName] = useState('')
  const [middleName, setMiddleName] = useState('')
  const [email, setEmail] = useState('')
  const [studentId, setStudentId] = useState('')
  const [yearLevel, setYearLevel] = useState('1st Year')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [confirmationMessage, setConfirmationMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user) {
    return <Navigate to={returnPath} replace />
  }

  const previewFullName = buildCanonicalFullName(firstName, middleName, surname)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setConfirmationMessage('')

    const cleanSurname = cleanWhitespace(surname)
    const cleanFirst = cleanWhitespace(firstName)
    const cleanMiddle = cleanWhitespace(middleName)
    const cleanFullName = buildCanonicalFullName(cleanFirst, cleanMiddle, cleanSurname)
    const cleanEmail = email.trim().toLowerCase()
    const cleanStudentId = studentId.trim()

    if (!cleanSurname) {
      setError('Enter your surname.')
      return
    }
    if (!cleanFirst) {
      setError('Enter your first name.')
      return
    }
    if (!SCHOOL_EMAIL_REGEX.test(cleanEmail)) {
      setError('Use your @msugensan.edu.ph email.')
      return
    }
    if (!STUDENT_ID_REGEX.test(cleanStudentId)) {
      setError('Enter your student ID like 2023-2774.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (!agreed) {
      setError('You must agree to the student services privacy notice before creating an account.')
      return
    }

    setSubmitting(true)
    try {
      const data = await signUp({
        email: cleanEmail,
        password,
        full_name: cleanFullName,
        first_name: cleanFirst,
        middle_name: cleanMiddle,
        surname: cleanSurname,
        year_level: yearLevel,
        student_id: cleanStudentId,
      })

      if (data?.session) {
        navigate(returnPath, { replace: true })
      } else {
        setConfirmationMessage(
          'Check your @msugensan.edu.ph inbox to confirm your account. If you do not see it, check your spam folder.'
        )
      }
    } catch {
      setError('We could not create your account. Check your details or contact SELENS.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div id="main-content" className="selens-paper-page min-h-[75vh]">
      <PageHeader
        title="Create Student Account"
        description="Register with your official MSU-General Santos email and student ID."
      />

      <div className="selens-container py-12 sm:py-16 flex justify-center">
        <div className="m-panel-light m-shadow max-w-lg w-full p-7 sm:p-9 space-y-6">
          {error && (
            <div
              role="alert"
              className="rounded-[14px] border border-red-200 bg-red-50 px-4 py-3 m-text-6 text-red-800"
            >
              {error}
            </div>
          )}

          {confirmationMessage ? (
            <div className="space-y-5">
              <div className="rounded-[14px] border-l-4 border-[#FFD100] bg-[#e7e8ea] px-4 py-4 m-text-6 text-[#121315]">
                {confirmationMessage}
              </div>
              <Link to={buildPortalAuthUrl('/portal/signin', returnPath)} className="m-btn">
                <span className="m-btn__label">Go to Sign in</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="m-field">
                  <label htmlFor="signup-surname" className="m-field__label">
                    Surname
                  </label>
                  <input
                    id="signup-surname"
                    type="text"
                    required
                    autoComplete="family-name"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    placeholder="Dela Cruz"
                    className="m-field__control"
                  />
                </div>

                <div className="m-field">
                  <label htmlFor="signup-first-name" className="m-field__label">
                    First Name
                  </label>
                  <input
                    id="signup-first-name"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Juan Miguel"
                    className="m-field__control"
                  />
                </div>
              </div>

              <div className="m-field">
                <label htmlFor="signup-middle-name" className="m-field__label">
                  Middle Name <span className="font-normal text-[#4d5158]">(Optional)</span>
                </label>
                <input
                  id="signup-middle-name"
                  type="text"
                  autoComplete="additional-name"
                  value={middleName}
                  onChange={(e) => setMiddleName(e.target.value)}
                  placeholder="Santos"
                  className="m-field__control"
                />
                {previewFullName ? (
                  <p className="text-xs text-[#4d5158]">
                    Documented as <strong className="font-medium text-[#121315]">{previewFullName}</strong>
                  </p>
                ) : (
                  <p className="text-xs text-[#4d5158]">
                    SELENS officers matching the official directory with their @msugensan.edu.ph email automatically unlock Officer Dashboard access.
                  </p>
                )}
              </div>

              <div className="m-field">
                <label htmlFor="signup-email" className="m-field__label">
                  School Email
                </label>
                <input
                  id="signup-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@msugensan.edu.ph"
                  className="m-field__control"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="m-field">
                  <label htmlFor="signup-student-id" className="m-field__label">
                    Student ID
                  </label>
                  <input
                    id="signup-student-id"
                    type="text"
                    required
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="2023-2774"
                    className="m-field__control"
                  />
                  <p className="text-xs text-[#4d5158]">Example: 2023-2774</p>
                </div>

                <div className="m-field">
                  <label htmlFor="signup-year-level" className="m-field__label">
                    Year Level
                  </label>
                  <select
                    id="signup-year-level"
                    value={yearLevel}
                    onChange={(e) => setYearLevel(e.target.value)}
                    className="m-field__control cursor-pointer"
                  >
                    {YEAR_LEVELS.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="m-field">
                <label htmlFor="signup-password" className="m-field__label">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="m-field__control !pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full inline-flex items-center justify-center text-[#4d5158] hover:text-[#121315] hover:bg-[#cdd0d4]/60 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-3 m-text-6 text-[#4d5158] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 rounded border border-[#cdd0d4] accent-[#121315]"
                />
                <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                  I agree that SELENS may use my name, school email, student ID, and year level to run student services. {'Questions about your data? Contact SELENS at iieeasteeg@msugensan.edu.ph or through facebook at https://www.facebook.com/selensmsugsc.'}
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="m-btn w-full"
              >
                <span className="m-btn__label">
                  {submitting ? 'Creating account...' : 'Create account'}
                </span>
              </button>

              <p className="text-center m-text-6 text-[#4d5158] pt-1">
                Already have an account?{' '}
                <Link
                  to={buildPortalAuthUrl('/portal/signin', returnPath)}
                  className="m-link text-[#121315] font-medium"
                >
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
