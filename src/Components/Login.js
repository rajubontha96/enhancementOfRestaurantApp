import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'

const Login = ({history}) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  // If already authenticated, go home
  useEffect(() => {
    const token = Cookies.get('jwt_token')
    if (token) {
      history.replace('/')
    }
  }, [history])

  const onSubmitForm = async event => {
    event.preventDefault()
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      history.replace('/')
    } else {
      setErrorMsg(data.error_msg)
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={onSubmitForm}>
        <label htmlFor="username">USERNAME</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label htmlFor="password">PASSWORD</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button role="button" type="submit">
          Login
        </button>
        {errorMsg !== '' && <p>{errorMsg}</p>}
      </form>
    </div>
  )
}

export default withRouter(Login)
