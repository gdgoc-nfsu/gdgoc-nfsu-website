# Editor login (Decap + GitHub) on your own VM

Who can do what is decided on GitHub, not in this project:

| Role   | How they get it                                    | What they can do                                   |
|--------|----------------------------------------------------|----------------------------------------------------|
| Admin  | Owns the repo (or has the Admin role)              | Adds/removes editors, approves and publishes posts |
| Editor | Added as a **collaborator with Write access**      | Signs in, writes posts, moves them to "In review"  |
| Anyone else | -                                             | Refused at sign-in (the helper checks write access) |

To add an editor: GitHub repo > Settings > Collaborators > Add people. To remove: same page. No code change.

## One-time setup
1. **GitHub OAuth App** (Settings > Developer settings > OAuth Apps > New): Homepage `http://34.75.237.100`, Callback `http://34.75.237.100/oauth/callback`. Copy the client ID, generate a secret.
2. **Protect `main`** so editors cannot publish alone: repo Settings > Branches (or Rulesets) > rule for `main` > *Require a pull request before merging* + *Require approvals: 1* (and leave "allow bypass" off for editors). The admin then approves/merges; "Ready" in the editor only works for them.
3. **On the VM**:
   ```bash
   cd /opt/gdg/GDG-Landing_page/oauth-proxy
   cp .env.example .env && nano .env        # fill in the values
   sudo cp gdg-oauth.service /etc/systemd/system/
   sudo systemctl enable --now gdg-oauth
   ```
4. **nginx**: add inside your `server { }` block, then `sudo nginx -t && sudo systemctl reload nginx`:
   ```nginx
   location /oauth/ {
       proxy_pass http://127.0.0.1:8787/;
       proxy_set_header Host $host;
       proxy_set_header X-Forwarded-Proto $scheme;
   }
   ```
5. **Edit `ctf-writeups/public/admin/config.yml`**: set `repo`, `base_url` (`http://34.75.237.100/oauth`), `site_url`, `display_url`, rebuild the site.

Use HTTPS in production (certbot works well with nginx); the helper marks its cookie Secure when `PUBLIC_URL` is https.

Check it: `journalctl -u gdg-oauth -f` shows `allowed: alice (editor)` or `denied: mallory` for each sign-in.
