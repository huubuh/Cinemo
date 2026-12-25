import { Link } from 'react-router-dom'

export default function TextLink(props) {
  return <Link className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline" {...props} />
}
