"use client";

import React, { useEffect, useState } from 'react'
import { TowColData } from '../../data/json/twoColData'
import PerfectScrollbar from "react-perfect-scrollbar";
import "../../../../node_modules/react-perfect-scrollbar/dist/css/styles.css";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { all_routes } from '@/routes/all_routes';
import { getItem, setItem } from '@/core/utils/storage';

const TwoColumnSidebar = () => {
    const routes = all_routes
    const Location = usePathname();
    const [subOpen, setSubopen] = useState<any>("");
    // Initialize without touching sessionStorage on the server
    const [activeMenu, setActiveMenu] = useState('');

    useEffect(() => {
        // Explicitly type the items in the menu traversal to avoid '{}' inference
        type SubMenuTwo = { route: string };
        type SubMenu = { route: string; subMenusTwo?: SubMenuTwo[] };
        type MenuItem = { menuValue: string; subMenus: SubMenu[] };

        const currentMenu = (TowColData as { menu: MenuItem[] }[])
            .flatMap((m) => m.menu)
            .find((m) =>
                m.subMenus.some(
                    (sm) =>
                        sm.route === Location ||
                        (sm.subMenusTwo && sm.subMenusTwo.some((sm2) => sm2.route === Location))
                )
            );

        if (currentMenu) {
            const menuValue = currentMenu.menuValue;
            setActiveMenu(menuValue);
            setItem('menuValue2', menuValue, 'session');
        } else {
            const savedMenu = getItem('menuValue2', 'session');
            if(savedMenu) {
                setActiveMenu(savedMenu);
            } else if (Location === '/layout-twocolumn') {
                setActiveMenu('Layouts');
                setItem('menuValue2', 'Layouts', 'session');
            }
        }
    }, [Location]);

    const showTabs = (res: any) => {
        const menuValue = res.menuValue;
        setActiveMenu(menuValue);
        setItem('menuValue2', menuValue, 'session');
    }

    const toggleSidebar = (title: any) => {
        setItem("menuOpened", title, 'local');
        if (title === subOpen) {
            setSubopen("");
        } else {
            setSubopen(title);
        }
    };
      
  return (
    <div className="two-col-sidebar" id="two-col-sidebar">
        <div className="sidebar sidebar-twocol">
            <div className="twocol-mini">
                <Link href={routes.adminDashboard} className="logo-small">
                    <img src="assets/img/logo-small.svg" alt="Logo"/>
                </Link>
                <PerfectScrollbar>
                <div className="sidebar-left slimscroll">
                    <div className="nav flex-column align-items-center nav-pills" id="sidebar-tabs" role="tablist"
                        aria-orientation="vertical">
                            {TowColData.map((mainMenu, index) => (
                                <React.Fragment key={`main-${index}`}>
                                {mainMenu.menu.map((title,i)=>(
                                   
                                 <Link href="#" className={`nav-link ${
                                    title?.subMenus
                                        ?.map((link: any) => link?.route)
                                        .includes(Location) 
                                        ? "active"
                                        : ""
                                    }`} onClick={()=>{showTabs(title)}} title={title.menuValue} key={i}>
                                 <i className={`ti ti-${title.icon}`}></i>
                             </Link>
                                )
                                )}
                                
                                </React.Fragment>
                            ))}
                       
                    </div>
                </div>
                </PerfectScrollbar>

            </div>
            <div className="sidebar-right">
                <div className="sidebar-logo mb-4">
                    <Link href={routes.adminDashboard} className="logo logo-normal">
                        <img src="assets/img/logo.svg" alt="Logo"/>
                    </Link>
                    <Link href={routes.adminDashboard} className="dark-logo">
                        <img src="assets/img/logo-white.svg" alt="Logo"/>
                    </Link>
                </div>
                <div className="sidebar-scroll">
                    <h6 className="mb-3">Welcome to SmartHR</h6>
                    <div className="text-center rounded bg-light p-3 mb-4">
                        <div className="avatar avatar-lg online mb-3">
                            <img src="assets/img/profiles/avatar-02.jpg" alt="Img" className="img-fluid rounded-circle"/>
                        </div>
                        <h6 className="fs-12 fw-normal mb-1">Adrian Herman</h6>
                        <p className="fs-10">System Admin</p>
                    </div>
                    <div className="tab-content" id="v-pills-tabContent">
                        <div className={`tab-pane d-block`} id="dashboard">
                            <ul>
                            {TowColData.map((mainMenu, index) => (
                                <React.Fragment key={`main-${index}`}>
                                    {mainMenu.menu.map((title: any, i: number) => (
                                    <React.Fragment key={`title-${i}`}>
                                        {activeMenu === title.menuValue && (
                                        <>
                                            <li className="menu-title">
                                            <span>{title.menuValue}</span>
                                            </li>
                                            {title.subMenus.map((subMenus: any, j: number) => (
                                            <React.Fragment key={`submenu-${j}`}>
                                                {title.hasSubRoute && (
                                                <li>
                                                    <Link
                                                    className={
                                                        subMenus.route === Location ? "active" : ""
                                                    }
                                                    href={subMenus.route}
                                                    >
                                                    {subMenus.menuValue}
                                                    </Link>
                                                </li>
                                                )}
                                                {title.hasSubRouteTwo && (
                                                <>
                                                    {subMenus.customSubmenuTwo ? (
                                                    <li className="submenu">
                                                        <Link
                                                        href="#"
                                                        className={`${
                                                            subMenus?.subMenus
                                                            ?.map((link: any) => link?.route)
                                                            .includes(Location)
                                                            ? "active"
                                                            : ""
                                                        } ${
                                                            subOpen === subMenus.menuValue ? "subdrop" : ""
                                                        }`}
                                                        onClick={() => toggleSidebar(subMenus.menuValue)}
                                                        >
                                                        <span>{subMenus.menuValue}</span>
                                                        <span className="menu-arrow"></span>
                                                        </Link>
                                                        <ul
                                                        style={{
                                                            display:
                                                            subOpen === subMenus.menuValue ? "block" : "none",
                                                        }}
                                                        >
                                                        {subMenus.subMenusTwo.map(
                                                            (subMenuTwo: any, k: number) => (
                                                            <li key={`submenu-two-${j}-${k}`}>
                                                                <Link
                                                                className={
                                                                    subMenuTwo.route === Location
                                                                    ? "active"
                                                                    : ""
                                                                }
                                                                href={subMenuTwo.route}
                                                                >
                                                                {subMenuTwo.menuValue}
                                                                </Link>
                                                            </li>
                                                            )
                                                        )}
                                                        </ul>
                                                    </li>
                                                    ) : (
                                                    <li key={`submenu-link-${j}`}>
                                                        <Link
                                                        href={subMenus.route}
                                                        className={
                                                            subMenus.route === Location ? "active" : ""
                                                        }
                                                        >
                                                        {subMenus.menuValue}
                                                        </Link>
                                                    </li>
                                                    )}
                                                </>
                                                )}
                                            </React.Fragment>
                                            ))}
                                        </>
                                        )}
                                    </React.Fragment>
                                    ))}
                                </React.Fragment>
                                ))}

                            </ul>
                        </div>
                        <div className="tab-pane fade" id="application">
                            <ul>
                                <li className="menu-title"><span>APPLICATION</span></li>
                                <li><Link href={all_routes.voiceCall}>Voice Call</Link></li>
                                <li><Link href={all_routes.videoCall}>Video Call</Link></li>
                                <li><Link href={all_routes.outgoingCall}>Outgoing Call</Link></li>
                                <li><Link href={all_routes.incomingCall}>Incoming Call</Link></li>
                                <li><Link href={all_routes.callHistory}>Call History</Link></li>
                                <li><Link href={all_routes.calendar}>Calendar</Link></li>
                                <li><Link href={all_routes.email}>Email</Link></li>
                                <li><Link href={all_routes.todo}>To Do</Link></li>
                                <li><Link href={all_routes.notes}>Notes</Link></li>
                                <li><Link href={all_routes.fileManager}>File Manager</Link></li>
                                <li><Link href={all_routes.kanbanView}>Kanban</Link></li>
                                <li><Link href={all_routes.invoices}>Invoices</Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="super-admin">
                            <ul>
                                <li className="menu-title"><span>SUPER ADMIN</span></li>
                                <li><Link href={all_routes.superAdminDashboard}>Dashboard</Link></li>
                                <li><Link href={all_routes.companiesGrid}>Companies</Link></li>
                                <li><Link href={all_routes.superAdminSubscriptions}>Subscriptions</Link></li>
                                <li><Link href={all_routes.superAdminPackages}>Packages</Link></li>
                                <li><Link href={all_routes.superAdminDomain}>Domain</Link></li>
                                <li><Link href={all_routes.superAdminPurchaseTransaction}>Purchase Transaction</Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="layout">
                            <ul>
                                <li className="menu-title"><span>LAYOUT</span></li>
                                <li><Link href={all_routes.Horizontal}><span>Horizontal</span></Link></li>
                                <li><Link href={all_routes.Detached}><span>Detached</span></Link></li>
                                <li><Link href={all_routes.Modern}><span>Modern</span></Link></li>
                                <li><Link href={all_routes.TwoColumn}><span>Two Column </span></Link></li>
                                <li><Link href={all_routes.Hovered}><span>Hovered</span></Link></li>
                                <li><Link href={all_routes.layoutBox}><span>Boxed</span></Link></li>
                                <li><Link href={all_routes.HorizontalSingle}><span>Horizontal Single</span></Link></li>
                                <li><Link href={all_routes.HorizontalOverlay}><span>Horizontal Overlay</span></Link>
                                </li>
                                <li><Link href={all_routes.HorizontalBox}><span>Horizontal Box</span></Link></li>
                                <li><Link href={all_routes.MenuAside}><span>Menu Aside</span></Link></li>
                                <li><Link href={all_routes.Transparent}><span>Transparent</span></Link></li>
                                <li><Link href={all_routes.WithoutHeader}><span>Without Header</span></Link></li>
                                <li><Link href={all_routes.layoutRtl}><span>RTL</span></Link></li>
                                <li><Link href={all_routes.layoutDark}><span>Dark</span></Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="projects">
                            <ul>
                                <li className="menu-title"><span>PROJECTS</span></li>
                                <li><Link href={all_routes.clientgrid}>Clients</Link></li>
                                <li className="submenu">
                                    <Link href="#"><span>Projects</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.project}>Projects</Link></li>
                                        <li><Link href={all_routes.tasks}>Tasks</Link></li>
                                        <li><Link href={all_routes.taskboard}>Task Board</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="crm">
                            <ul>
                                <li className="menu-title"><span>CRM</span></li>
                                <li><Link href={all_routes.contactGrid}><span>Contacts</span></Link></li>
                                <li><Link href={all_routes.companiesGrid}><span>Companies</span></Link></li>
                                <li><Link href={all_routes.dealsGrid}><span>Deals</span></Link></li>
                                <li><Link href={all_routes.leadsGrid}><span>Leads</span></Link></li>
                                <li><Link href={all_routes.pipeline}><span>Pipeline</span></Link></li>
                                <li><Link href={all_routes.analytics}><span>Analytics</span></Link></li>
                                <li><Link href={all_routes.activity}><span>Activities</span></Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="hrm">
                            <ul>
                                <li className="menu-title"><span>HRM</span></li>
                                <li className="submenu">
                                    <Link href="#"><span>Employees</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.employeeList}>Employee Lists</Link></li>
                                        <li><Link href={all_routes.employeeGrid}>Employee Grid</Link></li>
                                        <li><Link href={all_routes.employeedetails}>Employee Details</Link></li>
                                        <li><Link href={all_routes.departments}>Departments</Link></li>
                                        <li><Link href={all_routes.designations}>Designations</Link></li>
                                        <li><Link href={all_routes.policy}>Policies</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Tickets</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.tickets}>Tickets</Link></li>
                                        <li><Link href={all_routes.ticketDetails}>Ticket Details</Link></li>
                                    </ul>
                                </li>
                                <li><Link href={all_routes.holidays}><span>Holidays</span></Link></li>
                                <li className="submenu">
                                    <Link href="#"><span>Attendance</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li className="submenu submenu-two">
                                            <Link href="#">Leaves<span
                                                    className="menu-arrow inside-submenu"></span></Link>
                                            <ul>
                                                <li><Link href={all_routes.leaveadmin}>Leaves (Admin)</Link></li>
                                                <li><Link href={all_routes.leaveemployee}>Leave (Employee)</Link></li>
                                                <li><Link href={all_routes.leavesettings}>Leave Settings</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link href={all_routes.attendanceadmin}>Attendance (Admin)</Link></li>
                                        <li><Link href={all_routes.attendanceemployee}>Attendance (Employee)</Link></li>
                                        <li><Link href={all_routes.timesheet}>Timesheets</Link></li>
                                        <li><Link href={all_routes.scheduletiming}>Shift & Schedule</Link></li>
                                        <li><Link href={all_routes.overtime}>Overtime</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Performance</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.performanceIndicator}>Performance Indicator</Link></li>
                                        <li><Link href={all_routes.performanceReview}>Performance Review</Link></li>
                                        <li><Link href={all_routes.performanceAppraisal}>Performance Appraisal</Link></li>
                                        <li><Link href={all_routes.goalTracking}>Goal List</Link></li>
                                        <li><Link href={all_routes.goalType}>Goal Type</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Training</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.trainers}>Training List</Link></li>
                                        <li><Link href={all_routes.trainers}>Trainers</Link></li>
                                        <li><Link href={all_routes.trainingType}>Training Type</Link></li>
                                    </ul>
                                </li>
                                <li><Link href={all_routes.promotion}><span>Promotion</span></Link></li>
                                <li><Link href={all_routes.resignation}><span>Resignation</span></Link></li>
                                <li><Link href={all_routes.termination}><span>Termination</span></Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="finance">
                            <ul>
                                <li className="menu-title"><span>FINANCE & ACCOUNTS</span></li>
                                <li className="submenu">
                                    <Link href="#"><span>Sales</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.estimate}>Estimates</Link></li>
                                        <li><Link href={all_routes.invoices}>Invoices</Link></li>
                                        <li><Link href={all_routes.payments}>Payments</Link></li>
                                        <li><Link href={all_routes.expenses}>Expenses</Link></li>
                                        <li><Link href={all_routes.providentfund}>Provident Fund</Link></li>
                                        <li><Link href={all_routes.taxes}>Taxes</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Accounting</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.categories}>Categories</Link></li>
                                        <li><Link href={all_routes.budgets}>Budgets</Link></li>
                                        <li><Link href={all_routes.budgetexpenses}>Budget Expenses</Link></li>
                                        <li><Link href={all_routes.budgetrevenues}>Budget Revenues</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Payroll</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.employeesalary}>Employee Salary</Link></li>
                                        <li><Link href={all_routes.payslip}>Payslip</Link></li>
                                        <li><Link href={all_routes.payrollAddition}>Payroll Items</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="administration">
                            <ul>
                                <li className="menu-title"><span>ADMINISTRATION</span></li>
                                <li className="submenu">
                                    <Link href="#"><span>Assets</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.assetList}>Assets</Link></li>
                                        <li><Link href={all_routes.assetCategories}>Asset Categories</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Help & Supports</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.knowledgebase}>Knowledge Base</Link></li>
                                        <li><Link href={all_routes.activity}>Activities</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>User Management</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.users}>Users</Link></li>
                                        <li><Link href={all_routes.rolesPermissions}>Roles & Permissions</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"><span>Reports</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.expensesreport}>Expense Report</Link></li>
                                        <li><Link href={all_routes.invoicereport}>Invoice Report</Link></li>
                                        <li><Link href={all_routes.paymentreport}>Payment Report</Link></li>
                                        <li><Link href={all_routes.projectreport}>Project Report</Link></li>
                                        <li><Link href={all_routes.taskreport}>Task Report</Link></li>
                                        <li><Link href={all_routes.userreport}>User Report</Link></li>
                                        <li><Link href={all_routes.employeereport}>Employee Report</Link></li>
                                        <li><Link href={all_routes.payslipreport}>Payslip Report</Link></li>
                                        <li><Link href={all_routes.attendancereport}>Attendance Report</Link></li>
                                        <li><Link href={all_routes.leavereport}>Leave Report</Link></li>
                                        <li><Link href={all_routes.dailyreport}>Daily Report</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        General Settings
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.profilesettings}>Profile</Link></li>
                                        <li><Link href={all_routes.securitysettings}>Security</Link></li>
                                        <li><Link href={all_routes.notificationssettings}>Notifications</Link></li>
                                        <li><Link href={all_routes.connectedApps}>Connected Apps</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Website Settings
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.bussinessSettings}>Business Settings</Link></li>
                                        <li><Link href={all_routes.seoSettings}>SEO Settings</Link></li>
                                        <li><Link href={all_routes.localizationSettings}>Localization</Link></li>
                                        <li><Link href={all_routes.prefixes}>Prefixes</Link></li>
                                        <li><Link href={all_routes.preference}>Preferences</Link></li>
                                        <li><Link href={all_routes.performanceAppraisal}>Appearance</Link></li>
                                        <li><Link href={all_routes.language}>Language</Link></li>
                                        <li><Link href={all_routes.authenticationSettings}>Authentication</Link></li>
                                        <li><Link href={all_routes.aiSettings}>AI Settings</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">App Settings<span className="menu-arrow"></span></Link>
                                    <ul>
                                        <li><Link href={all_routes.salarySettings}>Salary Settings</Link></li>
                                        <li><Link href={all_routes.approvalSettings}>Approval Settings</Link></li>
                                        <li><Link href={all_routes.invoiceSettings}>Invoice Settings</Link></li>
                                        <li><Link href={all_routes.leaveType}>Leave Type</Link></li>
                                        <li><Link href={all_routes.customFields}>Custom Fields</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        System Settings
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.emailSettings}>Email Settings</Link></li>
                                        <li><Link href={all_routes.emailTemplates}>Email Templates</Link></li>
                                        <li><Link href={all_routes.smsSettings}>SMS Settings</Link></li>
                                        <li><Link href={all_routes.smsTemplate}>SMS Templates</Link></li>
                                        <li><Link href={all_routes.otpSettings}>OTP</Link></li>
                                        <li><Link href={all_routes.gdprCookies}>GDPR Cookies</Link></li>
                                        <li><Link href={all_routes.maintenanceMode}>Maintenance Mode</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Financial Settings
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.paymentGateways}>Payment Gateways</Link></li>
                                        <li><Link href={all_routes.taxRates}>Tax Rate</Link></li>
                                        <li><Link href={all_routes.currencies}>Currencies</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">Other Settings<span className="menu-arrow"></span></Link>
                                    <ul>
                                        <li><Link href={all_routes.customCss}>Custom CSS</Link></li>
                                        <li><Link href={all_routes.customJs}>Custom JS</Link></li>
                                        <li><Link href={all_routes.cronjob}>Cronjob</Link></li>
                                        <li><Link href={all_routes.storage}>Storage</Link></li>
                                        <li><Link href={all_routes.banIpAddress}>Ban IP Address</Link></li>
                                        <li><Link href={all_routes.backup}>Backup</Link></li>
                                        <li><Link href={all_routes.clearcache}>Clear Cache</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="content">
                            <ul>
                                <li className="menu-title"><span>CONTENT</span></li>
                                <li><Link href={all_routes.pages}>Pages</Link></li>
                                <li className="submenu">
                                    <Link href="#">
                                        Blogs
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.blogs}>All Blogs</Link></li>
                                        <li><Link href={all_routes.blogCategories}>Categories</Link></li>
                                        <li><Link href={all_routes.blogComments}>Comments</Link></li>
                                        <li><Link href={all_routes.blogTags}>Blog Tags</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Locations
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.countries}>Countries</Link></li>
                                        <li><Link href={all_routes.states}>States</Link></li>
                                        <li><Link href={all_routes.cities}>Cities</Link></li>
                                    </ul>
                                </li>
                                <li><Link href={all_routes.testimonials}>Testimonials</Link></li>
                                <li><Link href={all_routes.faq}>FAQ’S</Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="pages">
                            <ul>
                                <li className="menu-title"><span>PAGES</span></li>
                                <li><Link href={all_routes.starter}><span>Starter</span></Link></li>
                                <li><Link href={all_routes.profile}><span>Profile</span></Link></li>
                                <li><Link href={all_routes.gallery}><span>Gallery</span></Link></li>
                                <li><Link href={all_routes.searchresult}><span>Search Results</span></Link></li>
                                <li><Link href={all_routes.timeline}><span>Timeline</span></Link></li>
                                <li><Link href={all_routes.pricing}><span>Pricing</span></Link></li>
                                <li><Link href={all_routes.comingSoon}><span>Coming Soon</span></Link></li>
                                <li><Link href={all_routes.underMaintenance}><span>Under Maintenance</span></Link></li>
                                <li><Link href={all_routes.underConstruction}><span>Under Construction</span></Link></li>
                                <li><Link href={all_routes.apikey}><span>API Keys</span></Link></li>
                                <li><Link href={all_routes.privacyPolicy}><span>Privacy Policy</span></Link></li>
                                <li><Link href={all_routes.termscondition}><span>Terms & Conditions</span></Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="authentication">
                            <ul>
                                <li className="menu-title"><span>AUTHENTICATION</span></li>
                                <li className="submenu">
                                    <Link href="#">
                                        Login<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.login}>Cover</Link></li>
                                        <li><Link href={all_routes.login2}>Illustration</Link></li>
                                        <li><Link href={all_routes.login3}>Basic</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Register<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.register}>Cover</Link></li>
                                        <li><Link href={all_routes.register2}>Illustration</Link></li>
                                        <li><Link href={all_routes.register3}>Basic</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Forgot Password<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.forgotPassword}>Cover</Link></li>
                                        <li><Link href={all_routes.forgotPassword2}>Illustration</Link></li>
                                        <li><Link href={all_routes.forgotPassword3}>Basic</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Reset Password<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.resetPassword}>Cover</Link></li>
                                        <li><Link href={all_routes.resetPassword2}>Illustration</Link></li>
                                        <li><Link href={all_routes.resetPassword3}>Basic</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        Email Verification<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.emailVerification}>Cover</Link></li>
                                        <li><Link href={all_routes.emailVerification2}>Illustration</Link></li>
                                        <li><Link href={all_routes.emailVerification3}>Basic</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        2 Step Verification<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.twoStepVerification}>Cover</Link></li>
                                        <li><Link href={all_routes.twoStepVerification2}>Illustration</Link></li>
                                        <li><Link href={all_routes.twoStepVerification3}>Basic</Link></li>
                                    </ul>
                                </li>
                                <li><Link href={all_routes.lockScreen}>Lock Screen</Link></li>
                                <li><Link href={all_routes.error404}>404 Error</Link></li>
                                <li><Link href={all_routes.error500}>500 Error</Link></li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="ui-elements">
                            <ul>
                                <li className="menu-title"><span>UI INTERFACE</span></li>
                                <li className="submenu">
                                    <Link href="#">Base UI<span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li><Link href={all_routes.uiAlerts}>Alerts</Link></li>
                                        <li><Link href={all_routes.uiAccordion}>Accordion</Link></li>
                                        <li><Link href={all_routes.uiAvatar}>Avatar</Link></li>
                                        <li><Link href={all_routes.uiBadges}>Badges</Link></li>
                                        <li><Link href={all_routes.uiBorders}>Border</Link></li>
                                        <li><Link href={all_routes.uiButtons}>Buttons</Link></li>
                                        <li><Link href={all_routes.uiButtonsGroup}>Button Group</Link></li>
                                        <li><Link href={all_routes.uiBreadcrumb}>Breadcrumb</Link></li>
                                        <li><Link href={all_routes.uiCards}>Card</Link></li>
                                        <li><Link href={all_routes.uiCarousel}>Carousel</Link></li>
                                        <li><Link href={all_routes.uiColor}>Colors</Link></li>
                                        <li><Link href={all_routes.uiDropdowns}>Dropdowns</Link></li>
                                        <li><Link href={all_routes.grid}>Grid</Link></li>
                                        <li><Link href={all_routes.images}>Images</Link></li>
                                        <li><Link href={all_routes.lightbox}>Lightbox</Link></li>
                                        <li><Link href={all_routes.media}>Media</Link></li>
                                        <li><Link href={all_routes.modals}>Modals</Link></li>
                                        <li><Link href={all_routes.offcanvas}>Offcanvas</Link></li>
                                        <li><Link href={all_routes.pagination}>Pagination</Link></li>
                                        <li><Link href={all_routes.popover}>Popovers</Link></li>
                                        <li><Link href={all_routes.progress}>Progress</Link></li>
                                        <li><Link href={all_routes.placeholder}>Placeholders</Link></li>
                                        <li><Link href={all_routes.spinner}>Spinner</Link></li>
                                        <li><Link href={all_routes.sweetalert}>Sweet Alerts</Link></li>
                                        <li><Link href={all_routes.navTabs}>Tabs</Link></li>
                                        <li><Link href={all_routes.toasts}>Toasts</Link></li>
                                        <li><Link href={all_routes.tooltip}>Tooltips</Link></li>
                                        <li><Link href={all_routes.typography}>Typography</Link></li>
                                        <li><Link href={all_routes.video}>Video</Link></li>
                                        <li><Link href={all_routes.sortable}>Sortable</Link></li>
                                        <li><Link href={all_routes.swiperjs}>Swiperjs</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"> Advanced UI <span className="menu-arrow"></span> </Link>
                                    <ul>
                                        <li><Link href={all_routes.ribbon}>Ribbon</Link></li>
                                        <li><Link href={all_routes.clipboard}>Clipboard</Link></li>
                                        <li><Link href={all_routes.dragandDrop}>Drag & Drop</Link></li>
                                        <li><Link href={all_routes.rangeSlider}>Range Slider</Link></li>
                                        <li><Link href={all_routes.rating}>Rating</Link></li>
                                        <li><Link href={all_routes.rating}>Text Editor</Link></li>
                                        <li><Link href={all_routes.counter}>Counter</Link></li>
                                        <li><Link href={all_routes.scrollBar}>Scrollbar</Link></li>
                                        <li><Link href={all_routes.stickyNotes}>Sticky Note</Link></li>
                                        <li><Link href={all_routes.timeline}>Timeline</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#"> Forms <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                        <li className="submenu submenu-two">
                                            <Link href="#">Form Elements<span
                                                    className="menu-arrow inside-submenu"></span></Link>
                                            <ul>
                                                <li><Link href={all_routes.basicInput}>Basic Inputs</Link></li>
                                                <li><Link href={all_routes.checkboxandRadion}>Checkbox & Radios</Link></li>
                                                <li><Link href={all_routes.inputGroup}>Input Groups</Link></li>
                                                <li><Link href={all_routes.gridandGutters}>Grid & Gutters</Link></li>
                                                <li><Link href={all_routes.formSelect}>Form Select</Link></li>
                                                <li><Link href={all_routes.formMask}>Input Masks</Link></li>
                                                <li><Link href={all_routes.fileUpload}>File Uploads</Link></li>
                                                <li><Link href={all_routes.formPicker}>Form Picker</Link></li>
                                            </ul>
                                        </li>
                                        <li className="submenu submenu-two">
                                            <Link href="#">Layouts<span
                                                    className="menu-arrow inside-submenu"></span></Link>
                                            <ul>
                                                <li><Link href={all_routes.horizontalForm}>Horizontal Form</Link></li>
                                                <li><Link href={all_routes.verticalForm}>Vertical Form</Link></li>
                                                <li><Link href={all_routes.floatingLable}>Floating Labels</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link href={all_routes.formValidation}>Form Validation</Link></li>
                                        <li><Link href={all_routes.formSelect}>Select2</Link></li>
                                        <li><Link href={all_routes.formWizard}>Form Wizard</Link></li>
                                        <li><Link href={all_routes.formPicker}>Form Picker</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">Tables <span className="menu-arrow"></span></Link>
                                    <ul>
                                        <li><Link href={all_routes.tablesBasic}>Basic Tables </Link></li>
                                        <li><Link href={all_routes.dataTables}>Data Table </Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">Charts<span className="menu-arrow"></span> </Link>
                                    <ul>
                                        <li><Link href={all_routes.apexChart}>Apex Charts</Link></li>
                                        <li><Link href={all_routes.chart}>Chart C3</Link></li>
                                        <li><Link href={all_routes.chartJs}>Chart Js</Link></li>
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#" className="active">Icons<span
                                            className="menu-arrow"></span> </Link>
                                    <ul>
                                        <li><Link href={all_routes.fontawesome}>Fontawesome Icons</Link></li>

                                        <li><Link href={all_routes.bootstrapIcons}>Bootstrap Icons</Link></li>
                                        <li><Link href={all_routes.RemixIcons}>Remix Icons</Link></li>
                                        <li><Link href={all_routes.iconicIcon}>Ionic Icons</Link></li>
                                        <li><Link href={all_routes.materialIcon}>Material Icons</Link></li>
                                        <li><Link href={all_routes.pe7icon}>Pe7 Icons</Link></li>
                                    
                                        <li><Link href={all_routes.themifyIcon}>Themify Icons</Link></li>
                                        <li><Link href={all_routes.weatherIcon}>Weather Icons</Link></li>
                                        <li><Link href={all_routes.typicon}>Typicon Icons</Link></li>
                                        <li><Link href={all_routes.FlagIcons}>Flag Icons</Link></li>
                                        <li><Link href={all_routes.bootstrapIcons}>Bootstrap Icons</Link></li>
                                       
                                    </ul>
                                </li>
                                <li className="submenu">
                                    <Link href="#">
                                        <span>Maps</span>
                                        <span className="menu-arrow"></span>
                                    </Link>
                                    <ul>
                                      
                                        <li>
                                            <Link href={all_routes.mapLeaflet}>Leaflet</Link>
                                        </li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                        <div className="tab-pane fade" id="extras">
                            <ul>
                                <li className="menu-title"><span>EXTRAS</span></li>
                                <li><Link href="#">Documentation</Link></li>
                                <li><Link href="#">Change Log</Link></li>
                                <li className="submenu">
                                    <Link href="#"><span>Multi Level</span><span
                                            className="menu-arrow"></span></Link>
                                    <ul>
                                        <li><Link href="#">Multilevel 1</Link></li>
                                        <li className="submenu submenu-two">
                                            <Link href="#">Multilevel 2<span
                                                    className="menu-arrow inside-submenu"></span></Link>
                                            <ul>
                                                <li><Link href="#">Multilevel 2.1</Link></li>
                                                <li className="submenu submenu-two submenu-three">
                                                    <Link href="#">Multilevel 2.2<span
                                                            className="menu-arrow inside-submenu inside-submenu-two"></span></Link>
                                                    <ul>
                                                        <li><Link href="#">Multilevel 2.2.1</Link></li>
                                                        <li><Link href="#">Multilevel 2.2.2</Link></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                        <li><Link href="#">Multilevel 3</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default TwoColumnSidebar