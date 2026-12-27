// region 2. Project Libraries
import * as actionTypes from '../actionTypes';
// end-region

const adminInitState = {
  error: null,
  isLogin: false,
  profileName: null,
  show: false,
  userId: null,
};

const adminReducer = (globalState = adminInitState, action) => {
  switch (action.type) {
    case actionTypes.SHOW_ADMIN_WINDOW:
      return {
        ...globalState,
        show: true,
      };
    case actionTypes.HIDE_ADMIN_WINDOW:
      return {
        ...globalState,
        show: false,
      };
    case actionTypes.THIRD_PARTY_LOGIN_FULFILLED:
      return {
        ...globalState,
        isLogin: true,
        profileName: action.profileName,
        userId: action.userId,
      };
    case actionTypes.THIRD_PARTY_LOGIN_REJECTED:
      return {
        ...globalState,
        isLogin: false,
        error: action.err
      };
    case actionTypes.GET_COOKIES_LOGIN_STATE:
      return {
        ...globalState,
        ...action.loginState,
      };
    case actionTypes.THIRD_PARTY_SIGN_OUT:
      return {
        ...globalState,
        ...adminInitState,
      }
    default:
      return globalState;
  }
}

export default adminReducer;
