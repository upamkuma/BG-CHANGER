import
function App () {
  const [userdata, setUserData] = useState({
    username: "",
    usermail: "",
    password: "",
    confPassword:"",
    dob: "",
    phone: ""
  });

  const [errMsg, setErrMsg]  = useState({});
  const changeHandler = (e) => {
    const key = e.target.name;
    const textBoxValue = e.target.value;
    setUserData({...userdata, [key]:textBoxValue});
  }

  const validate = (e) => {
    e.preventDefault();
    const newMsg = {}
    if(!userdata.username || userdata.username.length<=3) {
      newMsg.username = "Invalid Username, Should contain more than 3 letters";

    }
    if(!userdata.usermail || userdata.username.length<=3) {
      newMsg.username = "Please enter your email address";

    }
    if(!userdata.password || userdata.username.length<=3) {
      newMsg.username = "Please enter your password";

    }
     setErrMsg(newMsg);
  }
   

  return (
    <>
    <header>
    <h1>Registration Form</h1>
    <h3>welcome : {userdata.username}</h3>
    </header>
    
    <form>
    <div className="form-group">
    <label>Enter your name</label>
    <input
     type = "text"
     placeholder="Enter your name"
     onChange={changeHandler}
     name = "username"/>
    
    </div></form>
    
    </>
  )
}