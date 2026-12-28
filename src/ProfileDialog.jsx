import { useState } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import PhotoCameraOutlined from "@mui/icons-material/PhotoCameraOutlined";

const MAX_PHOTO_SIZE = 8 * 1024 * 1024;
const MAX_PHOTO_EDGE = 512;
const SUPPORTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

function resizeProfilePhoto(file) {
  if (!SUPPORTED_PHOTO_TYPES.includes(file.type)) {
    throw new Error("unsupportedPhoto");
  }
  if (file.size > MAX_PHOTO_SIZE) {
    throw new Error("photoTooLarge");
  }

  const imageUrl = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        const scale = Math.min(1, MAX_PHOTO_EDGE / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        if (!context) throw new Error("photoProcessingFailed");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      } catch (error) {
        reject(error);
      } finally {
        URL.revokeObjectURL(imageUrl);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error("photoProcessingFailed"));
    };
    image.src = imageUrl;
  });
}

function ProfileDialog({
  open,
  onClose,
  profile,
  text,
  loadError,
  saveError,
  onSaveProfile,
}) {
  const [draft, setDraft] = useState(profile);
  const [photoError, setPhotoError] = useState("");
  const [formError, setFormError] = useState("");
  const [isProcessingPhoto, setIsProcessingPhoto] = useState(false);

  const closeDialog = (nextDraft = profile) => {
    setDraft(nextDraft);
    setPhotoError("");
    setFormError("");
    onClose();
  };

  const updateField = (field) => (event) => {
    setDraft((current) => ({ ...current, [field]: event.target.value }));
    setFormError("");
  };

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setIsProcessingPhoto(true);
    setPhotoError("");
    try {
      const avatar = await resizeProfilePhoto(file);
      setDraft((current) => ({ ...current, avatar }));
    } catch (error) {
      if (error.message === "unsupportedPhoto" || error.message === "photoTooLarge") {
        setPhotoError(text[error.message]);
      } else {
        console.error("Profile photo processing failed", error);
        setPhotoError(text.photoProcessingFailed);
      }
    } finally {
      setIsProcessingPhoto(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const displayName = draft.displayName.trim();
    const age = draft.age.trim();
    const numericAge = Number(age);
    if (!displayName) {
      setFormError(text.nameRequired);
      return;
    }
    if (age && (!Number.isInteger(numericAge) || numericAge < 1 || numericAge > 120)) {
      setFormError(text.ageInvalid);
      return;
    }
    const nextProfile = { ...draft, displayName };
    if (onSaveProfile(nextProfile)) closeDialog(nextProfile);
  };

  return (
    <Dialog
      open={open}
      onClose={() => closeDialog()}
      transitionDuration={140}
      fullWidth
      maxWidth="sm"
      aria-labelledby="profile-dialog-title"
      className="profile-dialog"
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle className="profile-dialog-title" id="profile-dialog-title">
          <Box>
            <Typography className="profile-dialog-eyebrow">{text.eyebrow}</Typography>
            <Typography component="span" className="profile-dialog-heading">{text.title}</Typography>
          </Box>
          <IconButton onClick={() => closeDialog()} aria-label={text.close}>
            <CloseOutlined />
          </IconButton>
        </DialogTitle>
        <DialogContent className="profile-dialog-content">
          <Box className="profile-photo-row">
            <Avatar className="profile-photo-preview" src={draft.avatar || undefined}>
              {draft.displayName.trim().charAt(0).toUpperCase()}
            </Avatar>
            <Box className="profile-photo-copy">
              <Typography className="profile-photo-title">{text.photo}</Typography>
              <Typography className="profile-photo-hint">{text.photoHint}</Typography>
              <Box className="profile-photo-actions">
                <Button
                  component="label"
                  className="profile-photo-button"
                  disabled={isProcessingPhoto}
                  startIcon={<PhotoCameraOutlined />}
                >
                  {isProcessingPhoto ? text.processingPhoto : text.uploadPhoto}
                  <input
                    hidden
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoChange}
                  />
                </Button>
                {draft.avatar && (
                  <Button
                    type="button"
                    className="profile-remove-photo"
                    startIcon={<CloseOutlined />}
                    onClick={() => setDraft((current) => ({ ...current, avatar: "" }))}
                  >
                    {text.removePhoto}
                  </Button>
                )}
              </Box>
            </Box>
          </Box>

          {(loadError || saveError || photoError || formError) && (
            <Alert severity="error" className="profile-dialog-alert">
              {loadError || saveError || photoError || formError}
            </Alert>
          )}

          <Box className="profile-fields-grid">
            <TextField
              fullWidth
              required
              className="profile-field-name"
              label={text.fullName}
              value={draft.displayName}
              onChange={updateField("displayName")}
              autoComplete="name"
              slotProps={{ htmlInput: { maxLength: 80 } }}
            />
            <TextField
              label={text.age}
              className="profile-field-age"
              type="number"
              value={draft.age}
              onChange={updateField("age")}
              slotProps={{ htmlInput: { min: 1, max: 120, inputMode: "numeric" } }}
            />
            <TextField
              fullWidth
              className="profile-field-location"
              label={text.location}
              placeholder={text.locationPlaceholder}
              value={draft.location}
              onChange={updateField("location")}
              slotProps={{ htmlInput: { maxLength: 100 } }}
            />
            <TextField
              fullWidth
              className="profile-field-phone"
              label={text.phone}
              type="tel"
              value={draft.phone}
              onChange={updateField("phone")}
              autoComplete="tel"
              slotProps={{ htmlInput: { maxLength: 32 } }}
            />
            <TextField
              fullWidth
              className="profile-field-occupation"
              label={text.occupation}
              value={draft.occupation}
              onChange={updateField("occupation")}
              slotProps={{ htmlInput: { maxLength: 80 } }}
            />
            <TextField
              fullWidth
              className="profile-field-about"
              multiline
              minRows={3}
              label={text.about}
              value={draft.about}
              onChange={updateField("about")}
              slotProps={{ htmlInput: { maxLength: 240 } }}
            />
          </Box>
          <Typography className="profile-storage-note">{text.storageNote}</Typography>
        </DialogContent>
        <DialogActions className="profile-dialog-actions">
          <Button type="button" className="profile-cancel-button" onClick={() => closeDialog()}>{text.cancel}</Button>
          <Button type="submit" variant="contained" className="profile-save-button">{text.save}</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default ProfileDialog;
