import { Button } from './ui/button.jsx'

export default function IconButton({ icon: Icon, label, ...props }) {
  return (
    <Button type="button" variant="ghost" size="icon" aria-label={label} title={label} {...props}>
      <Icon />
    </Button>
  )
}
