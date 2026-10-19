import { I18n } from '../translations';

/**
 * An object that represents a mapping of keys to string values.
 * @interface
 */
interface KeyStringValueMap {
  [key: string]: string;
}

/**
 * Freezes an object conforming to the KeyStringValueMap interface.
 * @function
 * @param {T} strings - The object to be frozen.
 * @returns {T} The frozen object.
 */
const freezeStringsObject = <T extends KeyStringValueMap>(strings: T): T => Object.freeze(strings);

/**
 * An object that contains all of the possible error messages that can be returned by the API.
 * @readonly
 * @enum {string}
 */
const APIError = freezeStringsObject({
  somethingWentWrong: I18n.t('apiError:somethingWentWrong'),
  networkError: I18n.t('apiError:networkError'),
  serverError: I18n.t('apiError:serverError'),
  timeoutError: I18n.t('apiError:timeoutError'),
  clientError: I18n.t('apiError:clientError'),
  cancelError: I18n.t('apiError:cancelError'),
  connectionError: I18n.t('apiError:connectionError'),
  unexpectedError: I18n.t('apiError:unexpectedError'),
  cancelSagaError: I18n.t('apiError:cancelSagaError'),
  error: I18n.t('apiError:error'),
  permissionIsUnavailable: I18n.t('apiError:permissionIsUnavailable'),
  permissionTypeIsUndefined: I18n.t('apiError:permissionTypeIsUndefined')
});

/**
 * A collection of error messages for the Yup validation schema.
 * @type {Object}
 */
const YupError = freezeStringsObject({
  requireNameError: I18n.t('yupError:requireNameError'),
  requireEmailError: I18n.t('yupError:requireEmailError'),
  invalidEmailError: I18n.t('yupError:invalidEmailError'),
  requirePasswordError: I18n.t('yupError:requirePasswordError'),
  lengthPasswordError: I18n.t('yupError:lengthPasswordError'),
  lowercasePasswordError: I18n.t('yupError:lowercasePasswordError'),
  uppercasePasswordError: I18n.t('yupError:uppercasePasswordError'),
  specialPasswordError: I18n.t('yupError:specialPasswordError'),
  digitPasswordError: I18n.t('yupError:digitPasswordError')
});

const Home = freezeStringsObject({
  homeScreenTitle: I18n.t('home:title'),
  details: I18n.t('home:details'),
  signIn: I18n.t('home:signIn'),
  lightTheme: I18n.t('home:lightTheme'),
  darkTheme: I18n.t('home:darkTheme')
});

const Details = freezeStringsObject({
  detailsScreenTitle: I18n.t('details:title')
});

const Auth = freezeStringsObject({
  hintName: I18n.t('auth:hintName'),
  hintEmail: I18n.t('auth:hintEmail'),
  hintPassword: I18n.t('auth:hintPassword'),
  btnSignIn: I18n.t('auth:btnSignIn'),
  btnSignUp: I18n.t('auth:btnSignUp'),
  signInTitle: I18n.t('auth:signInTitle'),
  signInSubtitle: I18n.t('auth:signInSubtitle'),
  signUpTitle: I18n.t('auth:signUpTitle'),
  signUpSubtitle: I18n.t('auth:signUpSubtitle'),
  noAccountLabel: I18n.t('auth:noAccountLabel'),
  hasAccountLabel: I18n.t('auth:hasAccountLabel'),
  signUpAction: I18n.t('auth:signUpAction'),
  signInAction: I18n.t('auth:signInAction')
});

const Profile = freezeStringsObject({
  title: I18n.t('profile:title'),
  btnLogout: I18n.t('profile:btnLogout')
});

// #region Routes
const Routes = freezeStringsObject({
  avaMitchellSheet: I18n.t('routes:avaMitchellSheet'),
  exploreModal: I18n.t('routes:exploreModal'),
  foodModal: I18n.t('routes:foodModal'),
  natureModal: I18n.t('routes:natureModal'),
  welcomeBack: I18n.t('routes:welcomeBack')
});
// #endregion Routes

/**
 * Strings of the dev-only component gallery.
 */
const Gallery = freezeStringsObject({
  text: I18n.t('gallery:text'),
  sample: I18n.t('gallery:sample'),
  icons: I18n.t('gallery:icons'),
  states: I18n.t('gallery:states'),
  emptyTitle: I18n.t('gallery:emptyTitle'),
  emptyMessage: I18n.t('gallery:emptyMessage'),
  errorTitle: I18n.t('gallery:errorTitle'),
  errorMessage: I18n.t('gallery:errorMessage'),
  retry: I18n.t('gallery:retry'),
  loading: I18n.t('gallery:loading'),
  skeleton: I18n.t('gallery:skeleton'),
  pressable: I18n.t('gallery:pressable'),
  pressMe: I18n.t('gallery:pressMe'),
  search: I18n.t('gallery:search'),
  searchPlaceholder: I18n.t('gallery:searchPlaceholder'),
  searchFilled: I18n.t('gallery:searchFilled')
});

const WelcomeBack = freezeStringsObject({
  brand: I18n.t('welcomeBack:brand'),
  title: I18n.t('welcomeBack:title'),
  subtitle: I18n.t('welcomeBack:subtitle'),
  emailLabel: I18n.t('welcomeBack:emailLabel'),
  emailPlaceholder: I18n.t('welcomeBack:emailPlaceholder'),
  passwordLabel: I18n.t('welcomeBack:passwordLabel'),
  passwordPlaceholder: I18n.t('welcomeBack:passwordPlaceholder'),
  showPassword: I18n.t('welcomeBack:showPassword'),
  hidePassword: I18n.t('welcomeBack:hidePassword'),
  logIn: I18n.t('welcomeBack:logIn'),
  loginMismatch: I18n.t('welcomeBack:loginMismatch'),
  invalidEmail: I18n.t('welcomeBack:invalidEmail'),
  shortPassword: I18n.t('welcomeBack:shortPassword'),
  hintPrefix: I18n.t('welcomeBack:hintPrefix'),
  hintDemoPassword: I18n.t('welcomeBack:hintDemoPassword'),
  hintSuffix: I18n.t('welcomeBack:hintSuffix')
});

const AvaMitchell = freezeStringsObject({
  initials: I18n.t('avaMitchell:initials'),
  name: I18n.t('avaMitchell:name'),
  email: I18n.t('avaMitchell:email'),
  saved: I18n.t('avaMitchell:saved'),
  savedCount: I18n.t('avaMitchell:savedCount'),
  notifications: I18n.t('avaMitchell:notifications'),
  notificationsHint: I18n.t('avaMitchell:notificationsHint'),
  darkAppearance: I18n.t('avaMitchell:darkAppearance'),
  logOut: I18n.t('avaMitchell:logOut'),
  closeSheet: I18n.t('avaMitchell:closeSheet')
});

const ExperienceDetail = freezeStringsObject({
  back: I18n.t('experienceDetail:back'),
  save: I18n.t('experienceDetail:save'),
  saved: I18n.t('experienceDetail:saved'),
  durationLabel: I18n.t('experienceDetail:durationLabel'),
  groupSizeLabel: I18n.t('experienceDetail:groupSizeLabel'),
  groupSize: I18n.t('experienceDetail:groupSize'),
  hours: I18n.t('experienceDetail:hours'),
  aboutTitle: I18n.t('experienceDetail:aboutTitle'),
  aboutBody: I18n.t('experienceDetail:aboutBody'),
  includedTitle: I18n.t('experienceDetail:includedTitle'),
  includedBody: I18n.t('experienceDetail:includedBody'),
  meetingTitle: I18n.t('experienceDetail:meetingTitle'),
  meetingBodyPrefix: I18n.t('experienceDetail:meetingBodyPrefix'),
  meetingBodySuffix: I18n.t('experienceDetail:meetingBodySuffix'),
  cancellationTitle: I18n.t('experienceDetail:cancellationTitle'),
  cancellationFree: I18n.t('experienceDetail:cancellationFree'),
  cancellationNone: I18n.t('experienceDetail:cancellationNone')
});

const BookBar = freezeStringsObject({
  perPerson: I18n.t('bookBar:perPerson'),
  bookNow: I18n.t('bookBar:bookNow')
});

const Explore = freezeStringsObject({
  greeting: I18n.t('explore:greeting'),
  searchPlaceholder: I18n.t('explore:searchPlaceholder'),
  allId: I18n.t('explore:allId'),
  adventure: I18n.t('explore:adventure'),
  food: I18n.t('explore:food'),
  nature: I18n.t('explore:nature'),
  wellness: I18n.t('explore:wellness'),
  featuredLabel: I18n.t('explore:featuredLabel'),
  slideLabel: I18n.t('explore:slideLabel'),
  sectionTitle: I18n.t('explore:sectionTitle'),
  found: I18n.t('explore:found'),
  saved: I18n.t('explore:saved'),
  noMatchesTitle: I18n.t('explore:noMatchesTitle'),
  noMatchesMessage: I18n.t('explore:noMatchesMessage'),
  emptyTitle: I18n.t('explore:emptyTitle'),
  emptyMessage: I18n.t('explore:emptyMessage'),
  errorTitle: I18n.t('explore:errorTitle'),
  errorMessage: I18n.t('explore:errorMessage'),
  retry: I18n.t('explore:retry'),
  loading: I18n.t('explore:loading'),
  tabHome: I18n.t('explore:tabHome'),
  tabProfile: I18n.t('explore:tabProfile'),
  profileAvatar: I18n.t('explore:profileAvatar')
});

const Search = freezeStringsObject({
  searchLabel: I18n.t('search:searchLabel'),
  filtersLabel: I18n.t('search:filtersLabel')
});

/**
 * Exporting all the strings in one object..
 * Separate string object like Home, Details & Auth etc...
 * base on your modules dir structure
 * @type {Object.<string, Record<string, string>>}
 */
export default Object.freeze({
  Routes,
  Gallery,
  Search,
  Explore,
  ExperienceDetail,
  BookBar,
  WelcomeBack,
  AvaMitchell,
  APIError,
  YupError,
  Home,
  Details,
  Auth,
  Profile
});
