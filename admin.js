const config = window.SUPABASE_CONFIG || {};
const loginPanel = document.getElementById("login-panel");
const dashboard = document.getElementById("dashboard");
const loginMessage = document.getElementById("login-message");
const dashboardMessage = document.getElementById("dashboard-message");
const authFlowType = new URLSearchParams(window.location.hash.slice(1)).get("type");

if (!config.url || !config.anonKey) {
  loginMessage.textContent = "Configurez l’URL et la clé publique Supabase dans supabase-config.js.";
} else {
  const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
  const supabase = createClient(config.url, config.anonKey);
  let currentUser = null;
  let currentRole = null;

  const serviceForm = document.getElementById("service-form");
  const albumForm = document.getElementById("album-form");
  const serviceAdminList = document.getElementById("services-admin-list");
  const albumsAdminList = document.getElementById("albums-admin-list");

  function showMessage(message, isError = false) {
    dashboardMessage.textContent = message;
    dashboardMessage.className = `mb-6 text-sm ${isError ? "text-red-300" : "text-green-300"}`;
  }

  function showLoginMessage(message, isError = false) {
    loginMessage.textContent = message;
    loginMessage.className = `mt-4 text-sm ${isError ? "text-red-300" : "text-gray-300"}`;
  }

  async function checkSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (data.session) await showDashboard(data.session.user);
  }

  async function showDashboard(user) {
    currentUser = user;
    const { data: profile, error } = await supabase
      .from("admin_users")
      .select("email, role")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) throw error;
    if (!profile || !["owner", "editor"].includes(profile.role)) {
      await supabase.auth.signOut();
      currentUser = null;
      throw new Error("Ce compte n’a pas de rôle administrateur.");
    }

    currentRole = profile.role;
    loginPanel.classList.add("hidden");
    dashboard.classList.remove("hidden");
    document.getElementById("account-email").textContent = profile.email;
    document.getElementById("account-role").textContent =
      currentRole === "owner" ? "Super administrateur" : "Administrateur secondaire";
    document.getElementById("invite-panel").classList.toggle("hidden", currentRole !== "owner");

    const passwordForm = document.getElementById("set-password-form");
    passwordForm.classList.toggle(
      "hidden",
      authFlowType !== "invite" && authFlowType !== "recovery"
    );

    try {
      await Promise.all([loadServices(), loadAlbums()]);
      if (currentRole === "owner") await loadAdmins();
    } catch (loadError) {
      showMessage(`Impossible de charger toutes les données : ${loadError.message}`, true);
    }
  }

  function resetServiceForm() {
    serviceForm.reset();
    document.getElementById("service-id").value = "";
    document.getElementById("service-active").checked = true;
    document.getElementById("service-price-label").value = "Sur devis";
  }

  function editService(service) {
    document.getElementById("service-id").value = service.id;
    document.getElementById("service-title").value = service.title;
    document.getElementById("service-description").value = service.description;
    document.getElementById("service-price").value = service.price ?? "";
    document.getElementById("service-currency").value = service.currency;
    document.getElementById("service-price-label").value = service.price_label;
    document.getElementById("service-price-unit").value = service.price_unit;
    document.getElementById("service-details").value = (service.details || []).join("\n");
    document.getElementById("service-featured").checked = service.featured;
    document.getElementById("service-active").checked = service.active;
    serviceForm.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("service-title").focus({ preventScroll: true });
  }

  async function loadServices() {
    const { data: services, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order");
    if (error) throw error;

    serviceAdminList.replaceChildren();
    services.forEach(service => {
      const item = document.createElement("article");
      item.className = "flex flex-wrap items-center justify-between gap-3 rounded border border-white/10 bg-dark p-4";
      const description = document.createElement("div");
      const title = document.createElement("p");
      title.className = "font-semibold";
      title.textContent = service.title;
      const price = document.createElement("p");
      price.className = "mt-1 text-xs text-gray-400";
      price.textContent = service.active ? serviceDisplayPrice(service) : "Masqué du site";
      description.append(title, price);

      const editButton = document.createElement("button");
      editButton.type = "button";
      editButton.className = "rounded border border-white/20 px-3 py-2 text-xs hover:border-gold hover:text-gold";
      editButton.textContent = "Modifier";
      editButton.addEventListener("click", () => editService(service));
      item.append(description, editButton);
      serviceAdminList.appendChild(item);
    });
  }

  function serviceDisplayPrice(service) {
    return service.price == null
      ? service.price_label || "Sur devis"
      : `${service.price} ${service.currency}${service.price_unit ? ` ${service.price_unit}` : ""}`;
  }

  serviceForm.addEventListener("submit", async event => {
    event.preventDefault();
    const id = document.getElementById("service-id").value;
    const priceValue = document.getElementById("service-price").value.trim();
    const service = {
      title: document.getElementById("service-title").value.trim(),
      description: document.getElementById("service-description").value.trim(),
      price: priceValue === "" ? null : Number(priceValue),
      price_label: document.getElementById("service-price-label").value.trim(),
      currency: document.getElementById("service-currency").value.trim() || "$",
      price_unit: document.getElementById("service-price-unit").value.trim(),
      details: document.getElementById("service-details").value
        .split("\n").map(line => line.trim()).filter(Boolean),
      featured: document.getElementById("service-featured").checked,
      active: document.getElementById("service-active").checked
    };

    if (!service.title || (service.price !== null && (!Number.isFinite(service.price) || service.price < 0))) {
      showMessage("Vérifiez le nom et le montant de la prestation.", true);
      return;
    }

    try {
      const query = id
        ? supabase.from("services").update(service).eq("id", id)
        : supabase.from("services").insert(service);
      const { error } = await query;
      if (error) throw error;
      resetServiceForm();
      await loadServices();
      showMessage("Prestation enregistrée.");
    } catch (error) {
      showMessage(`Erreur lors de l’enregistrement : ${error.message}`, true);
    }
  });

  document.getElementById("service-cancel").addEventListener("click", resetServiceForm);

  function resetAlbumForm() {
    albumForm.reset();
    document.getElementById("album-id").value = "";
    document.getElementById("album-date-input").value = String(new Date().getFullYear());
    document.getElementById("album-published-input").checked = true;
    document.getElementById("album-files").value = "";
  }

  function editAlbum(album) {
    document.getElementById("album-id").value = album.id;
    document.getElementById("album-title-input").value = album.title;
    document.getElementById("album-category-input").value = album.category;
    document.getElementById("album-description-input").value = album.description;
    document.getElementById("album-date-input").value = album.date_label;
    document.getElementById("album-published-input").checked = album.published;
    document.getElementById("album-files").value = "";
    albumForm.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("album-title-input").focus({ preventScroll: true });
  }

  async function privatePhotoUrl(path) {
    const { data, error } = await supabase.storage
      .from("portfolio")
      .createSignedUrl(path, 3600);
    if (error) throw error;
    return data.signedUrl;
  }

  async function loadAlbums() {
    const { data: albums, error } = await supabase
      .from("albums")
      .select("*, album_photos(id, storage_path, alt, sort_order)")
      .order("sort_order");
    if (error) throw error;
    const photoUrls = new Map(await Promise.all(
      albums.flatMap(album => album.album_photos.map(async photo => [
        photo.id,
        await privatePhotoUrl(photo.storage_path)
      ]))
    ));

    albumsAdminList.replaceChildren();
    albums.forEach(album => {
      const card = document.createElement("article");
      card.className = "rounded border border-white/10 bg-dark p-4";

      const header = document.createElement("div");
      header.className = "flex flex-wrap items-start justify-between gap-3";
      const text = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "font-semibold";
      title.textContent = album.title;
      const metadata = document.createElement("p");
      metadata.className = "mt-1 text-xs text-gray-400";
      metadata.textContent = `${album.category} · ${album.date_label} · ${album.published ? "Publié" : "Masqué"} · ${album.album_photos.length} photo(s)`;
      text.append(title, metadata);

      const actions = document.createElement("div");
      actions.className = "flex gap-2";
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "rounded border border-white/20 px-3 py-2 text-xs hover:border-gold hover:text-gold";
      edit.textContent = "Modifier";
      edit.addEventListener("click", () => editAlbum(album));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "rounded border border-red-300/40 px-3 py-2 text-xs text-red-200 hover:bg-red-950";
      remove.textContent = "Supprimer";
      remove.addEventListener("click", () => deleteAlbum(album));
      actions.append(edit, remove);
      header.append(text, actions);
      card.appendChild(header);

      const photos = document.createElement("div");
      photos.className = "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3";
      album.album_photos
        .sort((a, b) => a.sort_order - b.sort_order)
        .forEach(photo => {
          const figure = document.createElement("figure");
          figure.className = "relative";
          const image = document.createElement("img");
          image.src = photoUrls.get(photo.id);
          image.alt = photo.alt;
          image.loading = "lazy";
          image.className = "aspect-square w-full rounded object-cover";
          const removePhoto = document.createElement("button");
          removePhoto.type = "button";
          removePhoto.className = "absolute right-1 top-1 rounded bg-black/80 px-2 py-1 text-xs text-white hover:text-red-300";
          removePhoto.setAttribute("aria-label", `Supprimer ${photo.alt || "cette photo"}`);
          removePhoto.textContent = "×";
          removePhoto.addEventListener("click", () => deletePhoto(photo));
          figure.append(image, removePhoto);
          photos.appendChild(figure);
        });
      card.appendChild(photos);
      albumsAdminList.appendChild(card);
    });
  }

  async function uploadPhotos(albumId, files) {
    const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
    for (const file of files) {
      if (!allowedTypes.has(file.type) || file.size > 15 * 1024 * 1024) {
        throw new Error(`${file.name} : seuls JPEG, PNG ou WebP de 15 Mo maximum sont acceptés.`);
      }
    }

    const { data: existingPhotos, error: existingPhotosError } = await supabase
      .from("album_photos")
      .select("sort_order")
      .eq("album_id", albumId)
      .order("sort_order", { ascending: false })
      .limit(1);
    if (existingPhotosError) throw existingPhotosError;
    const firstSortOrder = existingPhotos.length ? existingPhotos[0].sort_order + 1 : 0;

    for (const [index, file] of files.entries()) {
      const safeName = file.name.normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9._-]/g, "-")
        .slice(-100);
      const path = `${albumId}/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from("portfolio")
        .upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;

      const { error: photoError } = await supabase.from("album_photos").insert({
        album_id: albumId,
        storage_path: path,
        alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
        sort_order: firstSortOrder + index
      });

      if (photoError) {
        await supabase.storage.from("portfolio").remove([path]);
        throw photoError;
      }
    }
  }

  albumForm.addEventListener("submit", async event => {
    event.preventDefault();
    const albumId = document.getElementById("album-id").value;
    const files = Array.from(document.getElementById("album-files").files || []);
    const album = {
      title: document.getElementById("album-title-input").value.trim(),
      category: document.getElementById("album-category-input").value,
      description: document.getElementById("album-description-input").value.trim(),
      date_label: document.getElementById("album-date-input").value.trim(),
      published: document.getElementById("album-published-input").checked
    };
    if (!album.title) {
      showMessage("Le titre de l’album est obligatoire.", true);
      return;
    }

    try {
      let savedAlbumId = albumId;
      if (albumId) {
        const { error } = await supabase.from("albums").update(album).eq("id", albumId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase.from("albums").insert(album).select("id").single();
        if (error) throw error;
        savedAlbumId = data.id;
      }

      if (files.length) await uploadPhotos(savedAlbumId, files);
      resetAlbumForm();
      await loadAlbums();
      showMessage("Album enregistré.");
    } catch (error) {
      showMessage(`Erreur lors de l’enregistrement de l’album : ${error.message}`, true);
    }
  });

  async function deletePhoto(photo) {
    if (!window.confirm("Supprimer cette photo du portfolio ?")) return;
    try {
      const { error: storageError } = await supabase.storage
        .from("portfolio").remove([photo.storage_path]);
      if (storageError) throw storageError;
      const { error } = await supabase.from("album_photos").delete().eq("id", photo.id);
      if (error) throw error;
      await loadAlbums();
      showMessage("Photo supprimée.");
    } catch (error) {
      showMessage(`Impossible de supprimer la photo : ${error.message}`, true);
    }
  }

  async function deleteAlbum(album) {
    if (!window.confirm(`Supprimer l’album « ${album.title} » et toutes ses photos ?`)) return;
    try {
      const paths = album.album_photos.map(photo => photo.storage_path);
      if (paths.length) {
        const { error: storageError } = await supabase.storage.from("portfolio").remove(paths);
        if (storageError) throw storageError;
      }
      const { error } = await supabase.from("albums").delete().eq("id", album.id);
      if (error) throw error;
      await loadAlbums();
      showMessage("Album supprimé.");
    } catch (error) {
      showMessage(`Impossible de supprimer l’album : ${error.message}`, true);
    }
  }

  document.getElementById("album-cancel").addEventListener("click", resetAlbumForm);

  async function loadAdmins() {
    const { data: admins, error } = await supabase
      .from("admin_users")
      .select("email, role, created_at")
      .order("created_at");
    if (error) throw error;

    const list = document.getElementById("admins-list");
    list.replaceChildren();
    admins.forEach(admin => {
      const item = document.createElement("p");
      item.className = "rounded border border-white/10 px-4 py-3";
      item.textContent = `${admin.email} — ${admin.role === "owner" ? "Super administrateur" : "Éditeur"}`;
      list.appendChild(item);
    });
  }

  document.getElementById("invite-form").addEventListener("submit", async event => {
    event.preventDefault();
    const emailInput = document.getElementById("invite-email");
    const email = emailInput.value.trim();
    try {
      const { data, error } = await supabase.functions.invoke("invite-editor", {
        body: { email }
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      emailInput.value = "";
      showMessage(data.message || `Invitation envoyée à ${email}.`);
      await loadAdmins();
    } catch (error) {
      showMessage(`Impossible d’envoyer l’invitation : ${error.message}`, true);
    }
  });

  document.getElementById("set-password-form").addEventListener("submit", async event => {
    event.preventDefault();
    const password = document.getElementById("new-password").value;
    const confirmation = document.getElementById("confirm-password").value;
    if (password.length < 8 || password !== confirmation) {
      showMessage("Les mots de passe doivent correspondre et contenir au moins 8 caractères.", true);
      return;
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      showMessage(`Impossible de définir le mot de passe : ${error.message}`, true);
      return;
    }
    document.getElementById("set-password-form").classList.add("hidden");
    document.getElementById("set-password-form").reset();
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    showMessage("Mot de passe enregistré.");
  });

  document.getElementById("login-form").addEventListener("submit", async event => {
    event.preventDefault();
    showLoginMessage("");
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      showLoginMessage(`Connexion impossible : ${error.message}`, true);
      return;
    }
    try {
      await showDashboard(data.user);
    } catch (dashboardError) {
      showLoginMessage(dashboardError.message, true);
    }
  });

  document.getElementById("forgot-password").addEventListener("click", async event => {
    const emailInput = document.getElementById("login-email");
    if (!emailInput.reportValidity()) return;

    const button = event.currentTarget;
    button.disabled = true;
    showLoginMessage("");

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        emailInput.value.trim(),
        { redirectTo: `${window.location.origin}${window.location.pathname}` }
      );
      if (error) throw error;

      showLoginMessage(
        "Si cette adresse correspond à un compte, un lien de réinitialisation sera envoyé."
      );
    } catch (error) {
      showLoginMessage(`Demande impossible : ${error.message}`, true);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById("logout-button").addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      showMessage(`Déconnexion impossible : ${error.message}`, true);
      return;
    }
    currentUser = null;
    currentRole = null;
    dashboard.classList.add("hidden");
    loginPanel.classList.remove("hidden");
    resetServiceForm();
    resetAlbumForm();
    showLoginMessage("Vous êtes déconnecté.");
  });

  supabase.auth.onAuthStateChange((_event, session) => {
    if (!session && currentUser) {
      currentUser = null;
      currentRole = null;
      dashboard.classList.add("hidden");
      loginPanel.classList.remove("hidden");
    }
  });

  checkSession().catch(error => {
    showLoginMessage(`Impossible de charger l’administration : ${error.message}`, true);
  });

  resetServiceForm();
  resetAlbumForm();
}
