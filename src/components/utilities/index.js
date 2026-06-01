import { UrlsBanks_BE_DESA } from "./UrlBanks_be_desa";
import { UrlsBanks_BE_TEST } from "./UrlBanks_be_test";
import { UrlsBanks_BI_DESA } from "./UrlBanks_bi_desa";
import { UrlsBanks_BI_TEST } from "./UrlBanks_bi_test";

//AWS
import { UrlsBanks_BI_AWS_TEST } from "./UrlBanks_bi_aws_test";
import { UrlsBanks_BE_AWS_TEST } from "./UrlBanks_be_aws_test";
import { UrlsBanks_BOGC_AWS_TEST } from "./UrlBanks_bogc_aws_test";
import { UrlsBanks_BI_AWS_CICD } from "./UrlBanks_bi_aws_cicd";
import { UrlsBanks_BE_AWS_CICD } from "./UrlBanks_be_aws_cicd";
import { UrlsBanks_BOGC_AWS_CICD } from "./UrlBanks_bogc_aws_cicd";
//FIN AWS
import { UrlsBanks_BOGC_DESA } from "./UrlBanks_bogc_desa";
import { UrlsBanks_BOGC_TEST } from "./UrlBanks_bogc_test";
import { UrlsBanks_BOMA_DESA } from "./UrlBanks_boma_desa";
import { UrlsBanks_BOMA_TEST } from "./UrlBanks_boma_test";
import { UrlsBanks_FACTURADOR_DESA } from "./UrlBanks_facturador_desa";
import { UrlsBanks_FACTURADOR_TEST } from "./UrlBanks_facturador_test";
import { UrlsBanks_BO_COMERCIOS_DESA } from "./UrlBanks_boc_desa";
import { UrlsBanks_BO_COMERCIOS_TEST } from "./UrlBanks_boc_test";
import { UrlsBanks_BO_SHOPPING_DESA } from "./UrlBanks_bos_desa";
import { UrlsBanks_BO_SHOPPING_TEST } from "./UrlBanks_bos_test";
import { User_BE_DESA } from "./User_be_desa";
import { User_BE_TEST } from "./User_be_test";
import { User_BI_DESA } from "./User_bi_desa";
import { User_BI_TEST } from "./User_bi_test";
import { User_BOGC_DESA } from "./User_bogc_desa";
import { User_BOGC_TEST } from "./User_bogc_test";
import { User_BOMA_DESA } from "./User_boma_desa";
import { User_BOMA_TEST } from "./User_boma_test";
import { User_FACTURADOR_DESA } from "./User_facturador_desa";
import { User_FACTURADOR_TEST } from "./User_facturador_test";
import { User_BO_COMERCIOS_DESA } from "./User_boc_desa";
import { User_BO_COMERCIOS_TEST } from "./User_boc_test";
import { User_BO_SHOPPING_DESA } from "./User_bos_desa";
import { User_BO_SHOPPING_TEST } from "./User_bos_test";
import { UrlsBanks_BO_MUNI_DESA } from "./UrlBanks_bomuni_desa";
import { UrlsBanks_BO_MUNI_TEST } from "./UrlBanks_bomuni_test";
import { UrlsBanks_MUNI_APP_DESA } from "./UrlBanks_muniapp_desa";
import { UrlsBanks_MUNI_APP_TEST } from "./UrlBanks_muniapp_test";
import { User_BO_MUNI_DESA } from "./User_bomuni_desa";
import { User_BO_MUNI_TEST } from "./User_bomuni_test";
import { User_MUNIAPP_DESA } from "./User_muniapp_desa";
import { User_MUNIAPP_TEST } from "./User_muniapp_test";
import { UrlsBanks_BMB_BO_MUNI_DESA } from "./UrlBanks_bmb_bomuni_desa";
import { UrlsBanks_BMB_BO_MUNI_TEST } from "./UrlBanks_bmb_bomuni_test";
import { User_BMB_BO_MUNI_DESA } from "./User_bmb_bomuni_desa";
import { User_BMB_BO_MUNI_TEST } from "./User_bmb_bomuni_test";
import { User_BMB_MUNIAPP_DESA } from "./User_bmb_muniapp_desa";
import { User_BMB_MUNIAPP_TEST } from "./User_bmb_muniapp_test";
import { UrlsBanks_BMB_MUNI_APP_DESA } from "./UrlBanks_bmb_muniapp_desa";
import { UrlsBanks_BMB_MUNI_APP_TEST } from "./UrlBanks_bmb_muniapp_test";
import { UrlsBanks_BILLETERA_DESA } from "./UrlBanks_billetera_desa";
import { UrlsBanks_BILLETERA_TEST } from "./UrlBanks_billetera_test";
import { UrlBanks_bi_mobile_desa } from "./UrlBanks_bi_mobile_desa";
import { UrlBanks_bi_mobile_test } from "./UrlBanks_bi_mobile_test";
import { UrlBanks_be_mobile_desa } from "./UrlBanks_be_mobile_desa";
import { UrlBanks_be_mobile_test } from "./UrlBanks_be_mobile_test";
import { list } from "postcss";
export const listTiposBancos = [
  {
    key: "bi",
    nombre: "Banca Individuo",
    listaDesa: UrlsBanks_BI_DESA,
    listaTest: UrlsBanks_BI_TEST,
    listaAwsTest: UrlsBanks_BI_AWS_TEST,
    listaAwsCicd: UrlsBanks_BI_AWS_CICD,
    userDesa: User_BI_DESA,
    userTest: User_BI_TEST,
  },
  // {
  //     key: "billetera",
  //     nombre: "Billetera",
  //     listaDesa: UrlsBanks_BILLETERA_DESA,
  //     listaTest: UrlsBanks_BILLETERA_TEST,
  //     userDesa: User_BI_DESA,
  //     userTest: User_BI_TEST,
  // },
  {
    key: "be",
    nombre: "Banca Empresa",
    listaDesa: UrlsBanks_BE_DESA,
    listaTest: UrlsBanks_BE_TEST,
    listaAwsTest: UrlsBanks_BE_AWS_TEST,
    listaAwsCicd: UrlsBanks_BE_AWS_CICD,
    userDesa: User_BE_DESA,
    userTest: User_BE_TEST,
  },
  {
    key: "bogc",
    nombre: "BO Comercial",
    listaDesa: UrlsBanks_BOGC_DESA,
    listaTest: UrlsBanks_BOGC_TEST,
    listaAwsTest: UrlsBanks_BOGC_AWS_TEST,
    listaAwsCicd: UrlsBanks_BOGC_AWS_CICD,
    userDesa: User_BOGC_DESA,
    userTest: User_BOGC_TEST,
  },
  {
    key: "bo_muni",
    nombre: "BO Municipalidad",
    listaDesa: UrlsBanks_BMB_BO_MUNI_DESA,
    listaTest: UrlsBanks_BMB_BO_MUNI_TEST,
  },
  // {
  //     key: "boma",
  //     nombre: "Agencia",
  //     listaDesa: UrlsBanks_BOMA_DESA,
  //     listaTest: UrlsBanks_BOMA_TEST,
  //     userDesa: User_BOMA_DESA,
  //     userTest: User_BOMA_TEST,
  // },
  // {
  //     key: "facturador",
  //     nombre: "Facturador",
  //     listaDesa: UrlsBanks_FACTURADOR_DESA,
  //     listaTest: UrlsBanks_FACTURADOR_TEST,
  //     userDesa: User_FACTURADOR_DESA,
  //     userTest: User_FACTURADOR_TEST,
  // },
  // {
  //     key: "bo_comercios",
  //     nombre: "BO Comercios",
  //     listaDesa: UrlsBanks_BO_COMERCIOS_DESA,
  //     listaTest: UrlsBanks_BO_COMERCIOS_TEST,
  //     userDesa: User_BO_COMERCIOS_DESA,
  //     userTest: User_BO_COMERCIOS_TEST,
  // },
  // {
  //     key: "bo_shopping",
  //     nombre: "BO Shopping",
  //     listaDesa: UrlsBanks_BO_SHOPPING_DESA,
  //     listaTest: UrlsBanks_BO_SHOPPING_TEST,
  //     userDesa: User_BO_SHOPPING_DESA,
  //     userTest: User_BO_SHOPPING_TEST,
  // },
  // {
  //     key: "bo_muni",
  //     nombre: "BO Municipalidad",
  //     listaDesa: UrlsBanks_BMB_BO_MUNI_DESA,
  //     listaTest: UrlsBanks_BMB_BO_MUNI_TEST,
  //     userDesa: User_BMB_BO_MUNI_DESA,
  //     userTest: User_BMB_BO_MUNI_TEST,
  // },
  // {
  //     key: "muni_app",
  //     nombre: "Muni App",
  //     listaDesa: UrlsBanks_BMB_MUNI_APP_DESA,
  //     listaTest: UrlsBanks_BMB_MUNI_APP_TEST,
  //     userDesa: User_BMB_MUNIAPP_DESA,
  //     userTest: User_BMB_MUNIAPP_TEST,
  // },
];

export const listaProyectosBMB = [
  {
    key: "bo_muni",
    nombre: "BO BMB",
    listaDesa: UrlsBanks_BMB_BO_MUNI_DESA,
    listaTest: UrlsBanks_BMB_BO_MUNI_TEST,
  },
  //     {
  //         key: "muni_app",
  //         nombre: "Muni App",
  //         listaDesa: UrlsBanks_BMB_MUNI_APP_DESA,
  //         listaTest: UrlsBanks_BMB_MUNI_APP_TEST,
  //     },
];

export const usuariosBMB = [
  //     {
  //         key: "bo_muni",
  //         nombre: "BO Municipalidad",
  //         userDesa: User_BMB_BO_MUNI_DESA,
  //         userTest: User_BMB_BO_MUNI_TEST,
  //     },
  //     {
  //         key: "muni_app",
  //         nombre: "Muni App",
  //         userDesa: User_BMB_MUNIAPP_DESA,
  //         userTest: User_BMB_MUNIAPP_TEST,
  //     },
];

export const listaProyectosMobileTablet = [
  {
    key: "bi_mobile",
    nombre: "Banca Individuo Mobile",
    listaDesa: UrlBanks_bi_mobile_desa,
    listaTest: UrlBanks_bi_mobile_test,
  },
  {
    key: "be_mobile",
    nombre: "Banca Empresa Mobile",
    listaDesa: UrlBanks_be_mobile_desa,
    listaTest: UrlBanks_be_mobile_test,
  },
  // {
  //     key: "muni_app",
  //     nombre: "Muni App",
  //     listaDesa: UrlsBanks_BMB_MUNI_APP_DESA,
  //     listaTest: UrlsBanks_BMB_MUNI_APP_TEST,
  // },
];
