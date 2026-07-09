import { useState } from 'react'
import TextField from '@/components/TextField'
import Button from '@/components/Button'
import { useNavigate } from 'react-router'

export default function SignIn() {
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const navigate = useNavigate()

  function signIn(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (id.trim() && pw.trim()) {
      const user = {
        name: 'HEROPY',
        age: 85,
        email: 'theheropy@gmail.com'
      }
      const accessToken = 'abcdefghijkmln'
      localStorage.setItem('accessToken', accessToken)
      sessionStorage.setItem('user', JSON.stringify(user))
      navigate('/')
    }
  }

  return (
    <>
      <form onSubmit={signIn}>
        <TextField
          label="ID"
          placeholder="ID를 입력해주세요."
          type="text"
          value={id}
          onChange={e => setId(e.target.value)}
        />
        <TextField
          label="PW"
          placeholder="PW를 입력해주세요"
          type="password"
          value={pw}
          onChange={e => setPw(e.target.value)}
        />
        <Button type="submit">로그인</Button>
      </form>
    </>
  )
}
