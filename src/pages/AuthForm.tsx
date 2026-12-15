import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { Button } from '../components/common/Button'
const F = ({ label, name, type = 'text' }: { label: string; name: string; type?: string }) => <label className="grid gap-1 text-[13px] text-warm">{label}<input required name={name} type={type} className="field" /></label>
export default function AuthForm({ register = false }: { register?: boolean }) {
  const { login } = useAuth(), toast = useToast(), nav = useNavigate()
  return <div className="wrap"><form className="mx-auto mb-16 mt-8 max-w-md border border-line bg-white p-5 sm:p-8 md:mb-20 md:mt-12 md:p-10" onSubmit={(e) => {
    e.preventDefault(); const f = new FormData(e.currentTarget)
    if (register && f.get('password') !== f.get('confirm')) return toast('Passwords do not match')
    const name = register ? String(f.get('name')) : 'Dewi Anggraini'; login({ name, email: String(f.get(register ? 'email' : 'id')).includes('@') ? String(f.get(register ? 'email' : 'id')) : 'dewi@email.com' }); toast(`Welcome, ${name}`); nav('/account') }}>
    <h1 className="mb-5 text-4xl sm:text-5xl">{register ? 'Create account' : 'Welcome back'}</h1>
    <div className="mb-5 grid gap-3.5">{register ? <><F label="Full name" name="name" /><F label="Email" name="email" type="email" /><F label="Phone number" name="phone" type="tel" /><F label="Password" name="password" type="password" /><F label="Confirm password" name="confirm" type="password" /></> : <><F label="Email or phone number" name="id" /><F label="Password" name="password" type="password" /></>}</div>
    {!register && <div className="mb-5 flex justify-between"><label><input type="checkbox" /> Remember me</label><button type="button" className="underline" onClick={() => toast('Reset link sent if the account exists')}>Forgot password?</button></div>}
    <Button className="w-full">{register ? 'Create account' : 'Login'}</Button>
    <p className="mt-5 text-center text-warm">{register ? 'Have an account? ' : 'New here? '}<Link className="underline" to={register ? '/login' : '/register'}>{register ? 'Login' : 'Register'}</Link></p></form></div>
}
