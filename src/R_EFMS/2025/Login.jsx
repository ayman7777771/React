import React from 'react';

const Login = () => {
    return (
        <div>
            <h1>Vous etes déja Membre:</h1>
            <form>
                <p>Saississez vos parametre d'acces</p>
                <br></br>
                Nom d'utilisateur <input type='email'></input>
                <br></br>
                Mot de passe <input type='password'></input>
                <br></br>
                <input type='submit' value={'Se connecter'}></input>
                
            </form>
        </div>
    );
}

export default Login;
