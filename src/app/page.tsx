import Image from "next/image";
export default function Home() {
  return (
    <>
      <div className="ellipse ellipse1"></div>
      <div className="ellipse ellipse2"></div>
      <div className="ellipse ellipse3"></div>

      <div className="dashboard-main-area">
        <div className="dashboard-area d-flex align-items-start">
          <div className="dashboard-left position-relative">
            <div className="logo mb40">
              <a href="#">
                <img
                  src="/assets/images/logo.png"
                  alt="logo"
                  className="w-100"
                />
              </a>
            </div>

            <div className="logo2 mb40">
              <a href="#">
                <img
                  src="../assets/images/dashboard/icon/small-logo.png"
                  alt="logo"
                  className="w-100"
                />
              </a>
            </div>

            <div className="dashboard-left-menu">
              <ul>
                <li>
                  <a href="dashboard.html" className="menu-active-bg">
                    <img
                      src="../assets/images/dashboard/icon/profile.png"
                      alt="icon"
                    />
                    <span className="left-menu-text">User Dashboard</span>
                  </a>
                </li>

                <li>
                  <a href="../admin/transaction.html">
                    <img
                      src="../assets/images/dashboard/icon/transactions.png"
                      alt="icon"
                    />
                    <span className="left-menu-text">Transactions</span>
                  </a>
                </li>

                <li>
                  <a href="../ico.html">
                    <img
                      src="../assets/images/dashboard/icon/ico.png"
                      alt="icon"
                    />
                    <span className="left-menu-text">ICO</span>
                  </a>
                </li>

                <li>
                  <a href="refferal-link-details.html">
                   <Image
                      src="/assets/images/dashboard/icon/referral.png"
                      alt="icon"
                      width={24} // or whatever width you need
                      height={24} // required by Next.js Image
                    />
                    <span className="left-menu-text">Referral User</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="dashboard-right">
            <div className="dashboard-right-header-area d-flex align-items-center justify-content-between">
              <div className="page-info d-flex align-items-center">
                <div className="resize-icon">
                  <i className="fa-solid fa-expand"></i>
                </div>
                <h5 className="page-title">User Management</h5>
              </div>

              <div className="dashboard-header-right">
                <div className="d-flex align-items-center dashboard-header-right-group">
                  <div className="text-btn d-flex align-items-center border-gradient">
                    310 USDT
                    <span>
                      <img
                        src="../assets/images/dashboard/icon/wallet2.png"
                        alt="icon"
                      />
                    </span>
                  </div>
                  <div className="text-btn d-flex align-items-center border-gradient">
                    300 CRM
                    <span>
                      <img
                        src="../assets/images/icon/wallet.png"
                        alt="icon"
                      />
                    </span>
                  </div>

                  <div className="notification-icon position-relative">
                    <span>2+</span>
                    <img
                      src="../assets/images/dashboard/icon/bell.png"
                      alt="icon"
                      className="dropdown-toggle"
                    />
                    <ul
                      className="dropdown notification-box"
                      data-simplebar
                      style={{ height: "303px" }}
                    >
                      <li>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      </li>
                      <li>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      </li>
                      <li>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      </li>
                      <li>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      </li>
                      <li>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      </li>
                      <li>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                      </li>
                      <li>
                        <a
                          href="notification.html"
                          className="gradient-btn-small"
                        >
                          Show All
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="profile-mini-icon">
                    <a href="user-profile.html">
                      <img
                        src="../assets/images/dashboard/icon/user.png"
                        alt="user"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-body mt30 dashboard-box">
              <div className="user-info-overview-box d-flex align-items-center justify-content-between flex-wrap mt-2 g-20">
                <div className="user-info-text">
                  <div className="d-flex align-items-center g-5 mb-3">
                    <span className="text-white">
                      <b>Verified Status : </b>
                    </span>
                    <span className="verified-status d-flex align-items-center g-10">
                      <i className="fa-solid fa-circle-check"></i> Level-1
                    </span>
                  </div>
                  <h6>Username : hello12345</h6>
                  <h6>
                    Ethereum :{" "}
                    <span className="text-content">
                      0x73fCA0F1b86701ABb3De296C5B6B1b4bA1Ca2F9b
                    </span>
                  </h6>
                </div>

                <div className="batch-item text-center status-box d-flex align-items-center g-20">
                  <div className="w-100">
                    <p>Achieved Batch</p>
                    <ul
                      id="badgeList"
                      className="mt-3 d-flex justify-content-center flex-row-reverse align-items-center"
                    >
                      <li className="badge-item">
                        <img
                          className="rounded-circle batch-logo-sm"
                          src="../assets/images/batch/purchase.png"
                          alt="purchase"
                        />
                      </li>
                      <li className="badge-item">
                        <img
                          className="rounded-circle batch-logo-sm"
                          src="../assets/images/batch/referral.png"
                          alt="referral"
                        />
                      </li>
                      <li className="badge-item">
                        <img
                          className="rounded-circle batch-logo-sm"
                          src="../assets/images/batch/staking.png"
                          alt="staking"
                        />
                      </li>
                      <li className="badge-item">
                        <img
                          src="../assets/images/batch/exclusive.png"
                          alt="exclusive"
                          className="rounded-circle batch-logo-sm"
                        />
                      </li>
                      <li className="badge-count">5+</li>
                    </ul>
                    <div className="position-relative z-2">
                      <a
                        href="../user/batch-levels.html"
                        className="border-gradient btn3 mt-3"
                      >
                        See Details
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Add remaining dashboard body content similarly... */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
