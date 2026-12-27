// region 1. Platform Libraries
import Cookies from 'js-cookie';
import React, { useEffect } from 'react';
import { Modal } from 'react-bootstrap';
// end-region

// region 2. Project Libraries
import SignIn from './Sign_in';
import SignOut from './Sign_out';
// end-region

// region U. UI Markups
import './users.css';
// end-region

const Users = ({
  isLogin,
  getCookiesLoginState,
  onHide,
  profileName,
  show,
  thirdPartyLogin,
  thirdPartySignOut,
  userId,
}) => {

  useEffect(() => { // 載入 cookie
    const loginState = Cookies.get('loginState');
    if (loginState) {
      const { isLogin, profileName, userId } = JSON.parse(loginState); // 舊 cookie 可能還有 token，不讀進來
      getCookiesLoginState({ isLogin, profileName, userId });
    }
  }, [getCookiesLoginState]);

  useEffect(() => { // 利用 cookie 儲存登入
    if (isLogin === true) {
      Cookies.set(
        'loginState',
        { isLogin, profileName, userId },
        { expires: 7 }
      );
      onHide();
    };
  }, [isLogin, profileName, userId, onHide]);

  return (
    <Modal {...{ show, onHide }} >
      {!isLogin ? (
        <SignIn {...{ show, onHide, thirdPartyLogin }} />
      ) : (
        <SignOut {...{ onHide, thirdPartySignOut }} />
      )}
    </Modal>
  );
};

export default Users;
