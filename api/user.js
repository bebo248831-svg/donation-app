import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from '@react-native-firebase/auth';

const auth = getAuth();

/* =========================
   إنشاء مستخدم
========================= */
export const createUser = async (fullName, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(userCredential.user, {
      displayName: fullName,
    });

    return {
      status: true,
      data: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: fullName,
      },
    };
  } catch (error) {
    return { status: false, error: error.message };
  }
};

/* =========================
   تسجيل دخول
========================= */
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const token = await userCredential.user.getIdToken();

    return {
      status: true,
      data: {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName,
        token,
      },
    };
  } catch (error) {
    return { status: false, error: error.message };
  }
};

/* =========================
   تسجيل خروج
========================= */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { status: true };
  } catch (error) {
    return { status: false, error: error.message };
  }
};

/* =========================
   المستخدم الحالي
========================= */
export const getCurrentUser = () => auth.currentUser;

export { auth };
