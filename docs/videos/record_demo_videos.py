#!/usr/bin/env python3
"""
Nurse Simulator Full-Stack — Automated Demo Tour & Error Simulation Video Recorder
==================================================================================
Records 7 crisp WebM (VP8, 1280x720) walkthrough videos using Python + Playwright (Chromium):

  1. docs/videos/user-tour/user-tour-full-flow.webm
     Complete normal-user PR07 flow: Guest Home -> Register -> Login -> Nurse List (101k+ live
     records, Cards/Table/Filter/Sort/Inspector) -> Home (Live Search Popup, 10-card Preview,
     <dialog> Inspect) -> Nurse Search -> Profile (View, Update, Safe Self-Delete -> Logout).

  2. docs/videos/error-404/error-404-not-found.webm
     Unknown route (/hospital-wing-inexistente) -> ErrorPage 404 -> recovery tips -> Home.

  3. docs/videos/error-401/error-401-unauthorized.webm
     authGuard blocking /nurse-list & /profile -> Guest Home auth search error & 401 locked
     preview -> /error/401 diagnostic page.

  4. docs/videos/error-403/error-403-forbidden-lockout.webm
     3 consecutive invalid logins triggering brute-force lockout -> Reset form recovery ->
     /error/403 diagnostic page.

  5. docs/videos/error-500/error-500-server-error.webm
     Simulated HTTP 500 raw HTML response on GET /api/nurse/index -> HTML error sanitization
     in Nurse List -> Retry Connection recovery -> /error/500 diagnostic page.

  6. docs/videos/error-offline/error-offline-network.webm
     Simulated total backend/network outage on Login (0 attempts consumed), Nurse List
     (error-offline.svg + Retry Connection) and Home live search -> /error/offline screen.

  7. docs/videos/error-validation-conflict/error-validation-conflict.webm
     Form validation & backend conflict errors: Register empty validation + 409 Conflict
     duplicate email, Login empty validation + 401 invalid credentials, Nurse Search empty
     query validation + 404 no matches.

Usage:
  python docs/videos/record_demo_videos.py --base-url http://localhost:4200
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any, Callable

from playwright.sync_api import Browser, Page, sync_playwright


VIEWPORT = {"width": 1280, "height": 720}


def save_recorded_video(webm_src: Path, dest_path: Path) -> None:
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(webm_src, dest_path)
    size_kb = dest_path.stat().st_size / 1024.0
    print(f"  [WEBM] Saved {dest_path} ({size_kb:.1f} KB)")


def http_json(url: str, method: str = "GET", payload: dict[str, Any] | None = None) -> tuple[int, Any]:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Accept": "application/json"}
    if data is not None:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=25.0) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return resp.status, json.loads(raw) if raw else None
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", errors="replace")
        try:
            return exc.code, json.loads(raw)
        except json.JSONDecodeError:
            return exc.code, raw


def cleanup_temp_nurse(base_url: str, email: str) -> None:
    try:
        st, body = http_json(f"{base_url}/api/nurse/search?q=Clara")
        if st == 200 and isinstance(body, list):
            for n in body:
                if isinstance(n, dict) and n.get("email") == email and n.get("id"):
                    http_json(f"{base_url}/api/nurse/{n['id']}", method="DELETE")
    except Exception:
        pass


def smooth_scroll(page: Page, y: int, pause_ms: int = 900) -> None:
    page.evaluate(f"window.scrollTo({{ top: {y}, behavior: 'smooth' }})")
    page.wait_for_timeout(pause_ms)


def record_scenario(
    browser: Browser,
    out_path: Path,
    scenario_fn: Callable[[Page], None],
) -> None:
    tmp_dir = Path(tempfile.mkdtemp(prefix="ns-video-"))
    try:
        context = browser.new_context(
            viewport=VIEWPORT,
            record_video_dir=str(tmp_dir),
            record_video_size=VIEWPORT,
        )
        page = context.new_page()
        try:
            scenario_fn(page)
        finally:
            video = page.video
            page.close()
            context.close()
            if video is not None:
                save_recorded_video(Path(video.path()), out_path)
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


def seed_browser_session(page: Page, base_url: str, nurse: dict[str, Any]) -> None:
    page.goto(f"{base_url}/home", wait_until="domcontentloaded")
    page.evaluate(
        "(n) => sessionStorage.setItem('nurse_simulator_session', JSON.stringify(n))",
        {"id": nurse["id"], "name": nurse["name"], "email": nurse["email"]},
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Record Nurse Simulator user tour and error simulation videos.")
    parser.add_argument("--base-url", default="http://localhost:4200", help="Frontend base URL")
    parser.add_argument(
        "--out-dir",
        default=str(Path(__file__).resolve().parent),
        help="Root videos directory (default: docs/videos)",
    )
    args = parser.parse_args()
    base_url = args.base_url.rstrip("/")
    out_dir = Path(args.out_dir)

    # Fetch an existing live nurse for read-only authenticated error simulations
    st_s, sample_list = http_json(f"{base_url}/api/nurse/search?q=Ana")
    assert st_s == 200 and isinstance(sample_list, list) and len(sample_list) > 0, "Backend must be running"
    existing_nurse = sample_list[0]

    ts = int(time.time())
    tour_name = f"Clara Tour {ts % 10000}"
    tour_updated_name = f"Clara Verified {ts % 10000}"
    tour_email = f"clara.tour.{ts}@hospital-demo.local"
    tour_pass = "NurseDemo2026!"

    print("=" * 76)
    print("  Nurse Simulator — Recording User Tour & 6 Error Simulation Videos (WebM)")
    print("=" * 76)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            # -----------------------------------------------------------------
            # VIDEO 1: COMPLETE NORMAL USER TOUR
            # -----------------------------------------------------------------
            print("\n[1/7] Recording normal user tour...")

            def run_user_tour(page: Page) -> None:
                try:
                    # 1. Guest Home
                    page.goto(f"{base_url}/home", wait_until="networkidle")
                    page.wait_for_timeout(1500)
                    smooth_scroll(page, 420, 1200)
                    smooth_scroll(page, 0, 800)

                    # 2. Go to Login -> click Register link
                    page.locator('[data-testid="guest-login-cta"]').click()
                    page.wait_for_url("**/login**", timeout=10000)
                    page.wait_for_timeout(1000)
                    page.locator('[data-testid="register-link"]').click()
                    page.wait_for_url("**/register**", timeout=10000)
                    page.wait_for_timeout(1000)

                    # 3. Register a new nurse (POST /nurse)
                    page.locator("#register-name").type(tour_name, delay=35)
                    page.locator("#register-email").type(tour_email, delay=25)
                    page.locator("#register-password").type(tour_pass, delay=35)
                    page.locator("#register-confirm-password").type(tour_pass, delay=35)
                    page.wait_for_timeout(900)
                    page.locator('button[type="submit"]').click()
                    page.locator('[data-testid="register-success"]').wait_for(state="visible", timeout=15000)
                    page.wait_for_timeout(1400)

                    # 4. Sign in with the new nurse (POST /nurse/login)
                    page.locator('[data-testid="go-to-login"]').click()
                    page.wait_for_url("**/login**", timeout=10000)
                    page.wait_for_timeout(700)
                    page.locator('input[name="username"]').type(tour_email, delay=25)
                    page.locator('input[name="password"]').type(tour_pass, delay=35)
                    page.locator('[data-testid="toggle-password"]').click()
                    page.wait_for_timeout(600)
                    page.locator('button[type="submit"]').click()
                    page.wait_for_url("**/nurse-list**", timeout=15000)

                    # 5. Nurse List Management Panel (live >100k dataset)
                    page.locator(".nurse-card").first.wait_for(state="visible", timeout=30000)
                    page.wait_for_timeout(1400)
                    page.locator('[data-testid="view-mode-table"]').click()
                    page.locator('[data-testid="nurse-table"]').wait_for(state="visible", timeout=5000)
                    page.wait_for_timeout(1200)
                    page.locator('[data-testid="view-mode-grid"]').click()
                    page.locator('[data-testid="sort-name-asc"]').click()
                    page.locator('[data-testid="quick-filter-input"]').type("Garcia", delay=55)
                    page.wait_for_timeout(1000)
                    page.locator(".nurse-card").first.click()
                    page.wait_for_timeout(600)
                    page.locator('[data-testid="copy-email-btn"]').click()
                    page.wait_for_timeout(1000)

                    # 6. Home Hub (authenticated): Live Search Popup + 10-card Preview + Quick Inspect <dialog>
                    page.locator('[data-testid="nav-home"]').click()
                    page.wait_for_url("**/home**", timeout=10000)
                    page.locator('[data-testid="home-nurse-preview-grid"]').wait_for(state="visible", timeout=30000)
                    page.wait_for_timeout(1300)
                    page.locator('[data-testid="home-search-input"]').type("Garcia", delay=60)
                    page.locator('[data-testid="home-search-results"]').wait_for(state="visible", timeout=10000)
                    page.wait_for_timeout(1400)
                    page.locator('[data-testid^="home-search-result-"]').first.click()
                    page.locator('[data-testid="home-inspect-name"]').wait_for(state="visible", timeout=5000)
                    page.wait_for_timeout(1300)
                    page.locator('[data-testid="home-inspect-close"]').click()
                    page.wait_for_timeout(500)
                    smooth_scroll(page, 950, 1400)
                    smooth_scroll(page, 0, 700)

                    # 7. Nurse Search screen
                    page.locator('[data-testid="nav-nurse-search"]').click()
                    page.wait_for_url("**/nurse-search**", timeout=10000)
                    page.wait_for_timeout(800)
                    page.locator('[data-testid="suggestion-garcia"]').click()
                    page.locator('[data-testid^="result-card-"]').first.wait_for(state="visible", timeout=10000)
                    page.wait_for_timeout(900)
                    page.locator('[data-testid^="result-card-"]').first.click()
                    page.locator('[data-testid="result-details"]').wait_for(state="visible", timeout=5000)
                    page.wait_for_timeout(1200)

                    # 8. Profile screen: View -> Update -> Safe Self-Delete -> Redirect to Guest Home
                    page.locator('[data-testid="nav-profile"]').click()
                    page.wait_for_url("**/profile**", timeout=10000)
                    page.locator('[data-testid="profile-name"]').wait_for(state="visible", timeout=10000)
                    page.wait_for_timeout(1000)
                    smooth_scroll(page, 260, 700)
                    page.locator('input[name="name"]').fill("")
                    page.locator('input[name="name"]').type(tour_updated_name, delay=35)
                    page.locator('[data-testid="save-profile-btn"]').click()
                    page.locator('[data-testid="profile-update-feedback"]').wait_for(state="visible", timeout=10000)
                    page.wait_for_timeout(1300)

                    smooth_scroll(page, 700, 900)
                    page.locator('[data-testid="delete-account-btn"]').click()
                    page.locator('[data-testid="delete-confirmation"]').wait_for(state="visible", timeout=5000)
                    page.wait_for_timeout(1200)
                    page.locator('[data-testid="confirm-delete-btn"]').click()
                    page.wait_for_url("**/home**", timeout=15000)
                    page.locator('[data-testid="home-guest-banner"]').wait_for(state="visible", timeout=10000)
                    page.wait_for_timeout(1500)
                finally:
                    cleanup_temp_nurse(base_url, tour_email)

            record_scenario(browser, out_dir / "user-tour" / "user-tour-full-flow.webm", run_user_tour)

            # -----------------------------------------------------------------
            # VIDEO 2: ERROR 404 — ROUTE NOT FOUND
            # -----------------------------------------------------------------
            print("\n[2/7] Recording Error 404 video...")

            def run_error_404(page: Page) -> None:
                page.goto(f"{base_url}/home", wait_until="networkidle")
                page.wait_for_timeout(1000)
                page.goto(f"{base_url}/hospital-wing-inexistente", wait_until="networkidle")
                page.locator('[data-testid="error-card"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(2000)
                smooth_scroll(page, 180, 1000)
                page.locator('[data-testid="cta-home"]').click()
                page.wait_for_url("**/home**", timeout=10000)
                page.wait_for_timeout(1200)

            record_scenario(browser, out_dir / "error-404" / "error-404-not-found.webm", run_error_404)

            # -----------------------------------------------------------------
            # VIDEO 3: ERROR 401 — UNAUTHORIZED & AUTHGUARD
            # -----------------------------------------------------------------
            print("\n[3/7] Recording Error 401 video...")

            def run_error_401(page: Page) -> None:
                # Direct navigation to protected /nurse-list -> authGuard redirects to /login
                page.goto(f"{base_url}/nurse-list", wait_until="networkidle")
                page.wait_for_url("**/login**", timeout=10000)
                page.wait_for_timeout(1400)

                # Guest Home: top search auth error + locked 401 Nurse List preview
                page.goto(f"{base_url}/home", wait_until="networkidle")
                page.wait_for_timeout(900)
                page.locator('[data-testid="home-search-input"]').type("Garcia", delay=60)
                page.locator('[data-testid="home-search-auth-error"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1600)
                page.locator('[data-testid="home-search-popup-close"]').click()
                smooth_scroll(page, 950, 1800)

                # Diagnostic /error/401 page
                page.goto(f"{base_url}/error/401", wait_until="networkidle")
                page.locator('[data-testid="error-card"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(2000)

            record_scenario(browser, out_dir / "error-401" / "error-401-unauthorized.webm", run_error_401)

            # -----------------------------------------------------------------
            # VIDEO 4: ERROR 403 — FORBIDDEN & BRUTE-FORCE LOGIN LOCKOUT
            # -----------------------------------------------------------------
            print("\n[4/7] Recording Error 403 & Login Lockout video...")

            def run_error_403(page: Page) -> None:
                page.goto(f"{base_url}/login", wait_until="networkidle")
                page.wait_for_timeout(1000)
                for attempt in range(1, 4):
                    page.locator('input[name="username"]').fill("intruder@hospital.com")
                    page.locator('input[name="password"]').fill(f"BadPassword{attempt}")
                    with page.expect_response("**/api/nurse/login*", timeout=15000):
                        page.locator('button[type="submit"]').click()
                    page.wait_for_timeout(1100)

                page.locator('[data-testid="login-locked"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1800)
                page.get_by_role("button", name="Reset form").click()
                page.wait_for_timeout(1000)

                # Diagnostic /error/403 screen
                page.goto(f"{base_url}/error/403", wait_until="networkidle")
                page.locator('[data-testid="error-card"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(2000)

            record_scenario(browser, out_dir / "error-403" / "error-403-forbidden-lockout.webm", run_error_403)

            # -----------------------------------------------------------------
            # VIDEO 5: ERROR 500 — INTERNAL SERVER ERROR + HTML SANITIZATION
            # -----------------------------------------------------------------
            print("\n[5/7] Recording Error 500 video...")

            def run_error_500(page: Page) -> None:
                seed_browser_session(page, base_url, existing_nurse)

                fail_once = {"active": True}

                def intercept_500(route: Any) -> None:
                    if fail_once["active"]:
                        route.fulfill(
                            status=500,
                            content_type="text/html",
                            body="<!DOCTYPE html><html><body><h1>Symfony 500 Internal Server Error</h1><pre>PDOException</pre></body></html>",
                        )
                    else:
                        route.continue_()

                page.route("**/api/nurse/index*", intercept_500)
                page.goto(f"{base_url}/nurse-list", wait_until="domcontentloaded")
                page.locator('[data-testid="nurse-list-error"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(2200)

                # Recover live data on Retry Connection
                fail_once["active"] = False
                page.locator('[data-testid="retry-btn"]').click()
                page.locator(".nurse-card").first.wait_for(state="visible", timeout=30000)
                page.wait_for_timeout(1500)
                page.unroute("**/api/nurse/index*", intercept_500)

                # Diagnostic /error/500 screen
                page.goto(f"{base_url}/error/500", wait_until="networkidle")
                page.locator('[data-testid="error-card"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(2000)

            record_scenario(browser, out_dir / "error-500" / "error-500-server-error.webm", run_error_500)

            # -----------------------------------------------------------------
            # VIDEO 6: ERROR OFFLINE — BACKEND UNREACHABLE / NETWORK LOSS
            # -----------------------------------------------------------------
            print("\n[6/7] Recording Error Offline video...")

            def run_error_offline(page: Page) -> None:
                def abort_api(route: Any) -> None:
                    route.abort("connectionrefused")

                page.route("**/api/nurse/**", abort_api)

                # 1. Login offline (server unavailable, does not consume attempts)
                page.goto(f"{base_url}/login", wait_until="networkidle")
                page.wait_for_timeout(800)
                page.locator('input[name="username"]').type("ana@mail.com", delay=30)
                page.locator('input[name="password"]').type("12345678", delay=30)
                page.locator('button[type="submit"]').click()
                page.locator('[data-testid="login-unavailable"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1800)

                # 2. Nurse List offline
                seed_browser_session(page, base_url, existing_nurse)
                page.goto(f"{base_url}/nurse-list", wait_until="domcontentloaded")
                page.locator('[data-testid="nurse-list-error"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1800)

                # 3. Diagnostic /error/offline screen
                page.unroute("**/api/nurse/**", abort_api)
                page.goto(f"{base_url}/error/offline", wait_until="networkidle")
                page.locator('[data-testid="error-card"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(2000)

            record_scenario(browser, out_dir / "error-offline" / "error-offline-network.webm", run_error_offline)

            # -----------------------------------------------------------------
            # VIDEO 7: VALIDATION & CONFLICT ERRORS (400 / 409 / 404 NO MATCHES)
            # -----------------------------------------------------------------
            print("\n[7/7] Recording Validation & Conflict Errors video...")

            def run_validation_conflict(page: Page) -> None:
                # 1. Register empty validation + 409 Conflict duplicate email
                page.goto(f"{base_url}/register", wait_until="networkidle")
                page.wait_for_timeout(900)
                page.locator('button[type="submit"]').click()
                page.locator('[data-testid="name-error"]').wait_for(state="visible", timeout=5000)
                page.wait_for_timeout(1400)

                page.locator("#register-name").type("Duplicate Ana", delay=30)
                page.locator("#register-email").type(existing_nurse["email"], delay=25)
                page.locator("#register-password").type("ValidPass2026!", delay=30)
                page.locator("#register-confirm-password").type("ValidPass2026!", delay=30)
                with page.expect_response("**/api/nurse*", timeout=15000):
                    page.locator('button[type="submit"]').click()
                page.locator('[data-testid="register-error"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1800)

                # 2. Login empty validation + invalid credentials (401)
                page.goto(f"{base_url}/login", wait_until="networkidle")
                page.wait_for_timeout(700)
                page.locator('button[type="submit"]').click()
                page.locator('[data-testid="username-error"]').wait_for(state="visible", timeout=5000)
                page.wait_for_timeout(1200)
                page.locator('input[name="username"]').type(existing_nurse["email"], delay=25)
                page.locator('input[name="password"]').type("WrongPass999", delay=30)
                with page.expect_response("**/api/nurse/login*", timeout=15000):
                    page.locator('button[type="submit"]').click()
                page.locator('[data-testid="login-error"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1500)

                # 3. Nurse Search empty query validation + 404 no matches
                seed_browser_session(page, base_url, existing_nurse)
                page.goto(f"{base_url}/nurse-search", wait_until="networkidle")
                page.wait_for_timeout(700)
                page.locator('[data-testid="search-btn"]').click()
                page.locator('[data-testid="query-error"]').wait_for(state="visible", timeout=5000)
                page.wait_for_timeout(1200)
                page.locator('[data-testid="search-input"]').type("NoExisteEnfermero999", delay=35)
                page.locator('[data-testid="search-btn"]').click()
                page.locator('[data-testid="no-results"]').wait_for(state="visible", timeout=10000)
                page.wait_for_timeout(1800)

            record_scenario(
                browser,
                out_dir / "error-validation-conflict" / "error-validation-conflict.webm",
                run_validation_conflict,
            )
        finally:
            browser.close()

    print("\nALL 7 VIDEOS RECORDED TO WEBM SUCCESSFULLY!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
