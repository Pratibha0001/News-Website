import React, { useEffect , useState } from 'react'
import {Link, useNavigate, useSearchParams} from 'react-router-dom'

export default function Navbar() {
  let [languageName , setLanguageName] = useState("Hindi")
     let [search,setSearch] = useState("")

  let [q,setQ] =useState("")
  let [language,setLanguage]= useState("hi")
  let [searchParams] = useSearchParams()
  let navigate = useNavigate()
  function postSearch(e){
    e.preventDefault()
    navigate(`/?q=${search}&language=${language}`)
    setSearch("")
  }
  useEffect(()=>{
    (()=>{
      setQ(searchParams?.get("q")??"All")
      setLanguage(searchParams?.get("language")??"hi")
    })()
  },[searchParams])
  return (
    <nav className="navbar navbar-expand-lg bg-secondary sticky-top">
  <div className="container-fluid">
    <Link className="navbar-brand text-light" to={`/?q=All&language=${language}`}>News App</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active text-light" aria-current="page" to={`/?q=All&language=${language}`}>All</Link>
        </li>
          <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Politics&language=${language}`}>Poitics</Link></li>
          <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Education&language=${language}`}>Education</Link></li>
          <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Crime&language=${language}`}>Crime</Link></li>
          <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Entertainment&language=${language}`}>Entertainment</Link></li>
        <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Science&language=${language}`}>Science</Link></li>
        <li className="nav-item"><Link className="nav-link text-light" to={`/?q=Technologies&language=${language}`}>Technologies</Link></li>
        <li className="nav-item dropdown text-light">
          <a className="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Other
          </a>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to={`/?q=Sports&language=${language}`}>Sports</Link></li>
            <li><Link className="dropdown-item" to={`/?q=Cricket&language=${language}`}>Cricket</Link></li>
            <li><Link className="dropdown-item" to={`/?q=Soccer&language=${language}`}>Soccer</Link></li>
            <li><Link className="dropdown-item" to={`/?q=world&language=${language}`}>World</Link></li>
            <li><Link className="dropdown-item" to={`/?q=India&language=${language}`}>India</Link></li>
          
          </ul>
        </li>
        <li className="nav-item dropdown ">
          <a className="nav-link dropdown-toggle text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            {languageName}
          </a>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to={`/?q=${q}&language=hi`} onClick={()=>(setLanguageName("Hindi"))}>Hindi</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=en`} onClick={()=>(setLanguageName("English"))}>English</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=es`} onClick={()=>(setLanguageName("Spanish"))}>Spanish</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=fr`} onClick={()=>(setLanguageName("Franch"))}>Franch</Link></li>
            <li><Link className="dropdown-item" to={`/?q=${q}&language=ja`} onClick={()=>(setLanguageName("Japanese"))}>Japanese</Link></li>
          
          </ul>
        </li>
      </ul>
      <form className="d-flex" role="search" onSubmit={postSearch}>
        <input className="form-control me-2 " onChange={(e)=>setSearch(e.target.value)}type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-light" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
  )
}
// import React from 'react'

// export default function Navbar() {
//   return (
//     <div>Navbar</div>
//   )
// }
