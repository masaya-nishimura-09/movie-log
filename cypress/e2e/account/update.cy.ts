import en from "../../../src/i18n/dictionaries/en.json";
import ja from "../../../src/i18n/dictionaries/ja.json";
import { demoAccount, emailChangeToken } from "../../support/commands";
import { fill } from "../../support/text";

const account = ja.account;

function loginWith(email: string, password: string) {
  cy.visit("/ja/login");
  cy.get("#email").type(email);
  cy.get("#password").type(password);
  cy.contains("button", ja.login.submit).click();
}

function section(title: string) {
  return cy.contains("section h2", title).closest("section").find("form");
}

describe("アカウント設定", () => {
  it("一覧に今の表示名とメールアドレスを出し、表示名の欄を開いた状態で開く", () => {
    cy.login();
    cy.visit("/ja/account");
    cy.contains("nav a", account.usernameTitle).should(
      "contain.text",
      "Demo User",
    );
    cy.contains("nav a", account.emailTitle).should(
      "contain.text",
      demoAccount.email,
    );
    cy.get("#username").should("have.value", "Demo User");
    cy.get("#email").should("not.exist");
  });

  it("一覧から項目を選ぶと、その項目の欄を開く", () => {
    cy.login();
    cy.visit("/ja/account");
    cy.contains("nav a", account.emailTitle).click();
    cy.location("search").should("eq", "?section=email");
    cy.contains("nav a", account.emailTitle).should(
      "have.attr",
      "aria-current",
      "page",
    );
    cy.get("#email").should("have.value", demoAccount.email);
    cy.get("#emailPassword").should("have.value", "");
    cy.contains("nav a", account.passwordTitle).click();
    cy.location("search").should("eq", "?section=password");
    cy.get("#oldPassword").should("have.value", "");
    cy.get("#newPassword").should("have.value", "");
    cy.contains("nav a", account.languageTitle).click();
    cy.contains("label", "English").should("be.visible");
    cy.contains("nav a", account.exportTitle).click();
    cy.contains("button", account.exportAction).should("be.visible");
  });

  it("表示名を変えて保存すると、保存したことを表示する", () => {
    cy.register().then(({ username }) => {
      cy.visit("/ja/account");
      cy.get("#username").clear().type(`${username}-renamed`);
      section(account.usernameTitle).contains("button", account.save).click();
      cy.contains(account.saved).should("be.visible");
      cy.get("#username").should("have.value", `${username}-renamed`);
      cy.get(`[aria-label="${ja.header.accountMenu}"]`).click();
      cy.contains(`${username}-renamed`).should("be.visible");
      cy.reload();
      cy.get("#username").should("have.value", `${username}-renamed`);
    });
  });

  it("表示名が空だと、エラーを表示する", () => {
    cy.login();
    cy.visit("/ja/account");
    cy.get("#username").clear();
    section(account.usernameTitle).contains("button", account.save).click();
    cy.contains(account.usernameError).should("be.visible");
  });

  it("メールアドレスを変えて保存すると、確認メールを送ったと表示し、アドレスは今のままにする", () => {
    cy.register().then(({ email, password }) => {
      cy.visit("/ja/account?section=email");
      cy.get("#email").clear().type(`new-${email}`);
      cy.get("#emailPassword").type(password);
      section(account.emailTitle).contains("button", account.save).click();
      section(account.emailTitle)
        .find("output")
        .should(
          "have.text",
          fill(account.emailChangeSent, { email: `new-${email}` }),
        );
      cy.contains(account.saved).should("not.exist");
      cy.get("#email").should("have.value", email);
      cy.get("#emailPassword").should("have.value", "");
      cy.reload();
      cy.get("#email").should("have.value", email);

      cy.clearCookies();
      loginWith(email, password);
      cy.location("pathname").should("eq", "/ja/records");
    });
  });

  it("新しいアドレスの確認が済むと切り替わり、新しいアドレスでログインできる", () => {
    cy.register().then(({ email, password }) => {
      const newEmail = `new-${email}`;
      cy.visit("/ja/account?section=email");
      cy.get("#email").clear().type(newEmail);
      cy.get("#emailPassword").type(password);
      section(account.emailTitle).contains("button", account.save).click();
      section(account.emailTitle).find("output").should("be.visible");
      cy.visit(`/ja/verify-email-change?token=${emailChangeToken(newEmail)}`);
      cy.contains("button", ja.verifyEmailChange.submit).click();
      cy.contains("h1", ja.verifyEmailChange.doneTitle).should("be.visible");
      cy.contains("a", ja.verifyEmailChange.toAccount).click();
      cy.location("pathname").should("eq", "/ja/account");
      cy.location("search").should("eq", "?section=email");
      cy.get("#email").should("have.value", newEmail);

      cy.clearCookies();
      loginWith(email, password);
      cy.get("[role=alert]").should("have.text", ja.login.invalidCredentials);
      loginWith(newEmail, password);
      cy.location("pathname").should("eq", "/ja/records");
    });
  });

  it("現在のパスワードが違うと、メールアドレスを変えられない", () => {
    cy.register().then(() => {
      cy.visit("/ja/account?section=email");
      cy.get("#email").clear().type("other@example.com");
      cy.get("#emailPassword").type("wrong-password");
      section(account.emailTitle).contains("button", account.save).click();
      cy.get("[role=alert]").should(
        "have.text",
        account.invalidCurrentPassword,
      );
    });
  });

  it("ほかの人が使っているアドレスでも、確認メールを送ったと表示する", () => {
    cy.register().then(({ email, password }) => {
      cy.visit("/ja/account?section=email");
      cy.get("#email").clear().type(demoAccount.email);
      cy.get("#emailPassword").type(password);
      section(account.emailTitle).contains("button", account.save).click();
      section(account.emailTitle)
        .find("output")
        .should(
          "have.text",
          fill(account.emailChangeSent, { email: demoAccount.email }),
        );
      cy.get("[role=alert]").should("not.exist");
      cy.get("#email").should("have.value", email);
    });
  });

  it("メールアドレスの形式が正しくないと、エラーを表示する", () => {
    cy.login();
    cy.visit("/ja/account?section=email");
    cy.get("#email").clear().type("not-an-email");
    cy.get("#emailPassword").type("short");
    section(account.emailTitle).contains("button", account.save).click();
    cy.contains(account.emailError).should("be.visible");
    cy.contains(account.passwordError).should("be.visible");
  });

  it("パスワードを変えると、新しいパスワードでログインできる", () => {
    cy.register().then(({ email, password }) => {
      const newPassword = "new-password-456";
      cy.visit("/ja/account?section=password");
      cy.get("#oldPassword").type(password);
      cy.get("#newPassword").type(newPassword);
      section(account.passwordTitle).contains("button", account.save).click();
      cy.contains(account.saved).should("be.visible");
      cy.get("#oldPassword").should("have.value", "");
      cy.get("#newPassword").should("have.value", "");

      cy.clearCookies();
      loginWith(email, password);
      cy.get("[role=alert]").should("have.text", ja.login.invalidCredentials);
      loginWith(email, newPassword);
      cy.location("pathname").should("eq", "/ja/records");
    });
  });

  it("現在のパスワードが違うと、パスワードを変えられない", () => {
    cy.register().then(() => {
      cy.visit("/ja/account?section=password");
      cy.get("#oldPassword").type("wrong-password");
      cy.get("#newPassword").type("new-password-456");
      section(account.passwordTitle).contains("button", account.save).click();
      cy.get("[role=alert]").should(
        "have.text",
        account.invalidCurrentPassword,
      );
    });
  });

  it("パスワードの形式が正しくないと、項目ごとにエラーを表示する", () => {
    cy.login();
    cy.visit("/ja/account?section=password");
    cy.get("#oldPassword").type("short");
    cy.get("#newPassword").type("short");
    section(account.passwordTitle).contains("button", account.save).click();
    cy.get("[role=alert]")
      .should("have.length", 2)
      .and("contain.text", account.passwordError);
  });

  it("目次へを押すと、記録の一覧に移る", () => {
    cy.login();
    cy.visit("/ja/account");
    cy.contains("a", ja.common.toContents).click();
    cy.location("pathname").should("eq", "/ja/records");
  });

  it("言語を English にすると、切り替えるあいだ Loading を出し、英語のアカウント設定に移る", () => {
    cy.login();
    cy.visit("/ja/account?section=language");
    cy.intercept({ method: "POST", pathname: "/ja/account" }, (req) => {
      req.on("response", (res) => {
        res.setDelay(1000);
      });
    });
    cy.contains("label", "English").click();
    cy.contains("output", "Loading...").should("be.visible");
    cy.location("pathname").should("eq", "/en/account");
    cy.location("search").should("eq", "?section=language");
    cy.contains("h1", en.account.title).should("be.visible");
    cy.contains("output", "Loading...").should("not.exist");
  });

  it("アカウントメニューからアカウント設定を開ける", () => {
    cy.login();
    cy.visit("/ja/records");
    cy.get(`[aria-label="${ja.header.accountMenu}"]`).click();
    cy.contains("[role=menuitem]", ja.header.account).click();
    cy.location("pathname").should("eq", "/ja/account");
  });
});

describe("退会", () => {
  it("退会するとログインできなくなる", () => {
    cy.register().then(({ email, password }) => {
      cy.visit("/ja/account");
      cy.contains("button", account.withdrawAction).click();
      cy.contains("[role=alertdialog]", account.withdrawConfirmTitle)
        .contains("button", account.withdrawConfirm)
        .click();
      cy.location("pathname").should("eq", "/ja/withdrawn");
      cy.contains("h1", ja.withdrawn.title).should("be.visible");
      cy.getCookie("access_token").should("be.null");
      cy.contains("a", ja.withdrawn.toTop).click();
      cy.location("pathname").should("eq", "/ja");
      loginWith(email, password);
      cy.get("[role=alert]").should("have.text", ja.login.invalidCredentials);
    });
  });

  it("キャンセルを押すと退会しない", () => {
    cy.register().then(() => {
      cy.visit("/ja/account");
      cy.contains("button", account.withdrawAction).click();
      cy.contains("[role=alertdialog] button", account.withdrawCancel).click();
      cy.get("[role=alertdialog]").should("not.exist");
      cy.reload();
      cy.location("pathname").should("eq", "/ja/account");
    });
  });

  it("保存中は、ボタンを保存中にして回転するアイコンを出し、押せなくする", () => {
    cy.register().then(({ username }) => {
      cy.visit("/ja/account");
      cy.get("#username").clear().type(`${username}-pending`);
      cy.intercept({ method: "POST", url: "/ja/account" }, (req) => {
        req.on("response", (res) => {
          res.setDelay(1500);
        });
      });
      section(account.usernameTitle).contains("button", account.save).click();
      section(account.usernameTitle)
        .contains("button", account.saving)
        .should("be.disabled")
        .and("have.attr", "aria-busy", "true")
        .find("[data-spinner]")
        .should("be.visible");
      cy.contains(account.saved).should("be.visible");
    });
  });

  it("退会中は、ボタンを退会処理中にして回転するアイコンを出し、ダイアログを閉じない", () => {
    cy.register().then(() => {
      cy.visit("/ja/account");
      cy.intercept({ method: "POST", url: "/ja/account" }, (req) => {
        req.on("response", (res) => {
          res.setDelay(1500);
        });
      });
      cy.contains("button", account.withdrawAction).click();
      cy.contains("[role=alertdialog] button", account.withdrawConfirm).click();
      cy.contains("[role=alertdialog] button", account.withdrawing)
        .should("be.disabled")
        .and("have.attr", "aria-busy", "true")
        .find("[data-spinner]")
        .should("be.visible");
      cy.contains("[role=alertdialog] button", account.withdrawCancel).should(
        "be.disabled",
      );
      cy.get("body").type("{esc}");
      cy.get("[role=alertdialog]").should("be.visible");
      cy.location("pathname").should("eq", "/ja/withdrawn");
    });
  });
});
