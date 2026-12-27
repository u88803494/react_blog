import * as actionTypes from '../actionTypes';
import firebase from 'firebase';

export const thirdPartyLoginFulfilled = ({ family_name, name, id }) => ({
  type: actionTypes.THIRD_PARTY_LOGIN_FULFILLED,
  profileName: family_name || name, // 有些帳號沒有填姓
  userId: id,
});

export const thirdPartyLoginRejected = (err) => ({
  type: actionTypes.THIRD_PARTY_LOGIN_REJECTED,
  err,
});

export const thirdPartyLogin = (provider) => dispatch => {
  firebase.auth().signInWithPopup(provider)
    .then(res => dispatch(thirdPartyLoginFulfilled(res.additionalUserInfo.profile))) // 只取用得到的，不把登入憑證放進 store
    .catch(err => dispatch(thirdPartyLoginRejected(err)));
};

export const thirdPartySignOut = () =>( {
  type: actionTypes.THIRD_PARTY_SIGN_OUT,
})

export const getCookiesLoginState = loginState => ({
  type: actionTypes.GET_COOKIES_LOGIN_STATE,
  loginState,
});
