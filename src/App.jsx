import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css'

import { useState, useEffect } from 'react'
import { createClient } from '@supabase/supabase-js'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import LoginPage from './pages/login';
import SignupPage from './pages/signup';

// const supabase_url = import.meta.env.VITE_SUPABASE_URL
// const supabase_key = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient('')

export default function App() {
  const [session, setSession] = useState(null)
    useEffect(() => {
      supabase.auth.getSession().then(({ data: { session } }) => {
        setSession(session)
      })
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
      })
      return () => subscription.unsubscribe()
    }, [])
    if (!session) {
      return (<Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />)
    }
    else {
      return (<div>Logged in!</div>)
    }

  // return (
  //   <Router>
  //     <Routes>
  //       <Route path="/" element={<LoginPage/>}/>
  //       <Route path="/SignUp" element={<SignupPage/>}/>
  //     </Routes>
  //   </Router>
  // )
}